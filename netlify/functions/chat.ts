import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";
import { GoogleGenAI } from '@google/genai';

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

export const handler: Handler = async (event: HandlerEvent, _context: HandlerContext) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (!geminiApiKey) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: 'Olá! Sou o concierge virtual do Base Hostel. No momento estou operando em modo demonstrativo (configure a GEMINI_API_KEY no painel da Netlify para respostas de IA completas). Para reservas e tarifas em tempo real, clique no botão "RESERVAR"!'
      }),
    };
  }

  try {
    const { message, history } = JSON.parse(event.body || "{}");
    const ai = new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: [
        ...(history || []),
        { role: 'user', parts: [{ text: message || '' }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: response.text }),
    };
  } catch (error) {
    console.error("AI Error:", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Falha na comunicação com o agente." }),
    };
  }
};
