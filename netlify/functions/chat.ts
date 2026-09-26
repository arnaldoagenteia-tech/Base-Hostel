import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";
import { processConciergeMessage } from "../../src/services/conciergeEngine.js";

export const handler: Handler = async (event: HandlerEvent, _context: HandlerContext) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  try {
    const { message, history } = JSON.parse(event.body || "{}");
    const clientIp = event.headers["x-nf-client-connection-ip"] || event.headers["client-ip"] || "netlify-client";

    const result = await processConciergeMessage({ message, history, clientIp });

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result),
    };
  } catch (error) {
    console.error("[Netlify Function] Concierge Error:", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Falha na comunicação com o concierge." }),
    };
  }
};

