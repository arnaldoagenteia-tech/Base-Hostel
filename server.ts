import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const SYSTEM_INSTRUCTION = `Você é o Concierge Virtual do Base Hostel. 
Seu tom é amigável, autêntico, jovem e prestativo. Você fala em Português do Brasil.
Seu objetivo é ajudar os hóspedes com informações sobre o hostel, localização e experiências.

REGRAS CRÍTICAS:
1. NÃO invente disponibilidade de quartos ou camas.
2. NÃO invente preços ou tarifas.
3. Se perguntarem sobre preços ou disponibilidade, diga que você pode ajudá-los a consultar o sistema oficial e sugira clicar no botão "RESERVAR" ou "VER DISPONIBILIDADE".
4. NÃO confirme reservas. Reservas só são válidas através do sistema HQBeds.
5. Seja honesto: se não souber uma informação específica sobre a estrutura, diga: "[CONTEÚDO PENDENTE — BASE HOSTEL]".

Informações do Base Hostel:
- Localização: [ENDEREÇO PENDENTE]
- Atmosfera: Social, autêntica, focada em conexões entre viajantes.
- Comodidades comuns: Cozinha compartilhada, áreas sociais amplas, Wi-Fi gratuito.
- Tipos de quarto: Dormitórios compartilhados e quartos privativos.`;

async function startServer() {
  const app = express();
  app.use(express.json());

  if (!isProd) {
    const vite = await createViteServer({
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
      
      // The history in the request is expected to be an array of { role: string, parts: { text: string }[] }
      // We need to include the system instruction in the chat creation or as the first message if needed,
      // but the new SDK allows config in generateContent.
      
      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: [
          ...history,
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
  app.get('*', async (req, res) => {
    if (isProd) {
      res.sendFile(path.join(__dirname, 'dist/index.html'));
    } else {
      const template = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Base Hostel | Viva como um Local</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;
      res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
    }
  });

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

startServer();
