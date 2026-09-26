import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';

const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey ? new GoogleGenAI({
  apiKey: geminiApiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

const SYSTEM_INSTRUCTION = `Você é o Concierge Virtual do Base Hostel. 
Seu tom é amigável, autêntico, jovem e prestativo. Você fala em Português do Brasil.
Seu objetivo é ajudar os hóspedes com informações sobre o hostel, localização e experiências em Belém.

REGRAS CRÍTICAS:
1. NÃO invente disponibilidade de quartos ou camas em tempo real.
2. NÃO invente preços ou tarifas fictícias.
3. Se perguntarem sobre preços ou disponibilidade, diga que você pode ajudá-los a consultar o sistema oficial e sugira clicar no botão "RESERVAR" ou "VER DISPONIBILIDADE" (link oficial: https://booking.hqbeds.com.br/basehostel).
4. NÃO confirme reservas. Reservas só são válidas através do sistema oficial HQBeds.
5. Seja honesto e prestativo com as informações reais do Base Hostel.

Informações Oficiais do Base Hostel:
- Localização: Rua Gama Abreu, 138 - Batista Campos, Belém - PA.
- Ponto de referência: No coração de Belém, próximo ao Theatro da Paz, Estação das Docas, Mercado Ver-o-Peso e Basílica de Nazaré.
- Estrutura: Casarão amplo e restaurado, combinando história, convivência e conforto.
- Acomodações: Dormitórios compartilhados femininos e mistos, quartos privativos e quartos para famílias.
- Comodidades: Ar-condicionado em todos os quartos, Wi-Fi gratuito de alta velocidade, café da manhã oferecido, cozinha compartilhada equipada e áreas sociais.
- Contato: Telefone/WhatsApp (91) 98550-7873 | E-mail: jorgeneto.j@gmail.com`;

async function startServer() {
  const app = express();
  app.use(express.json());

  let vite: any = null;

  if (!isProd) {
    vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
  }

  // AI Agent API
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      
      if (!ai) {
        return res.json({ 
          text: 'Olá! Sou o concierge virtual do Base Hostel. No momento estou operando em modo demonstrativo (configure a GEMINI_API_KEY no arquivo .env para respostas completas de IA). Para reservas e disponibilidade em tempo real, utilize os botões "Ver Disponibilidade" na página!' 
        });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: [
          ...(history || []),
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error('AI Error:', error);
      res.status(500).json({ error: 'Falha na comunicação com o agente.' });
    }
  });

  // Handle SPA routing
  app.get('*', async (req, res, next) => {
    const url = req.originalUrl;
    try {
      if (isProd) {
        res.sendFile(path.join(__dirname, 'dist/index.html'));
      } else {
        const indexPath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      }
    } catch (e) {
      if (vite) {
        vite.ssrFixStacktrace(e);
      }
      next(e);
    }
  });

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

startServer();

