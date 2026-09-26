import { GoogleGenAI } from '@google/genai';
import { BASE_HOSTEL_KNOWLEDGE, KnowledgeChunk } from '../data/knowledge/baseHostelKnowledge.js';

// Configuration Limits
export const MAX_INPUT_CHARS = 300;
export const MAX_HISTORY_MESSAGES = 4;
export const MAX_OUTPUT_TOKENS = 220;
export const TOP_K = 3;
export const RATE_LIMIT_MAX_REQUESTS = 8;
export const RATE_LIMIT_WINDOW_MS = 60 * 1000;

export const HQBEDS_OFFICIAL_URL = "https://booking.hqbeds.com.br/basehostel";
export const WHATSAPP_OFFICIAL_NUMBER = "5591985507873";

export type IntentType = 
  | 'PRECO'
  | 'DISPONIBILIDADE'
  | 'RESERVA'
  | 'ATENDIMENTO_HUMANO'
  | 'LOCALIZACAO'
  | 'ACOMODACOES'
  | 'COMODIDADES'
  | 'CHECKIN_CHECKOUT'
  | 'REGRAS'
  | 'TURISMO'
  | 'FAQ'
  | 'DESCONHECIDO';

export interface ActionResponse {
  type: 'BOOKING' | 'WHATSAPP' | 'NONE';
  label: string;
  url?: string;
}

export interface ConciergeResponse {
  text: string;
  message: string;
  intent: IntentType;
  action?: ActionResponse;
}

// In-memory rate limiting store (best-effort per instance)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(clientId: string = 'global'): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(clientId);

  if (!record || now > record.resetTime) {
    rateLimitStore.set(clientId, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  record.count += 1;
  return true;
}

// Text normalization helper
export function normalizeText(text: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim();
}

// Deterministic intent classifier
export function classifyIntent(query: string): IntentType {
  const norm = normalizeText(query);

  if (
    norm.includes('falar com') || 
    norm.includes('atendente') || 
    norm.includes('humano') || 
    norm.includes('whatsapp') || 
    norm.includes('zap') || 
    norm.includes('falar com pessoa') || 
    norm.includes('telefone') ||
    norm.includes('suporte')
  ) {
    return 'ATENDIMENTO_HUMANO';
  }

  if (
    norm.includes('quanto custa') || 
    norm.includes('preco') || 
    norm.includes('valor') || 
    norm.includes('diaria') || 
    norm.includes('tarifa') || 
    norm.includes('desconto') || 
    norm.includes('promocao')
  ) {
    return 'PRECO';
  }

  if (
    norm.includes('tem vaga') || 
    norm.includes('tem quarto') || 
    norm.includes('tem cama') || 
    norm.includes('disponibilidade') || 
    norm.includes('disponivel') || 
    norm.includes('lotado')
  ) {
    return 'DISPONIBILIDADE';
  }

  if (
    norm.includes('reservar') || 
    norm.includes('reserva') || 
    norm.includes('booking') || 
    norm.includes('agendar') || 
    norm.includes('fechar quarto') || 
    norm.includes('comprar')
  ) {
    return 'RESERVA';
  }

  if (
    norm.includes('endereco') || 
    norm.includes('onde fica') || 
    norm.includes('bairro') || 
    norm.includes('batista campos') || 
    norm.includes('gama abreu') || 
    norm.includes('localizacao') || 
    norm.includes('como chegar') || 
    norm.includes('mapa')
  ) {
    return 'LOCALIZACAO';
  }

  if (
    norm.includes('quarto') || 
    norm.includes('quartos') || 
    norm.includes('dormitorio') || 
    norm.includes('misto') || 
    norm.includes('feminino') || 
    norm.includes('privativo') || 
    norm.includes('familiar') || 
    norm.includes('beliche') || 
    norm.includes('cama') || 
    norm.includes('acomodacao')
  ) {
    return 'ACOMODACOES';
  }

  if (
    norm.includes('cafe') || 
    norm.includes('cafe da manha') || 
    norm.includes('wifi') || 
    norm.includes('internet') || 
    norm.includes('ar condicionado') || 
    norm.includes('climatizado') || 
    norm.includes('cozinha') || 
    norm.includes('locker') || 
    norm.includes('armario') || 
    norm.includes('comodidades') || 
    norm.includes('estrutura')
  ) {
    return 'COMODIDADES';
  }

  if (
    norm.includes('checkin') || 
    norm.includes('check in') || 
    norm.includes('checkout') || 
    norm.includes('check out') || 
    norm.includes('horario') || 
    norm.includes('chegada') || 
    norm.includes('saida') || 
    norm.includes('bagagem') || 
    norm.includes('mala')
  ) {
    return 'CHECKIN_CHECKOUT';
  }

  if (
    norm.includes('regras') || 
    norm.includes('politica') || 
    norm.includes('cancelamento') || 
    norm.includes('pet') || 
    norm.includes('animal') || 
    norm.includes('crianca') || 
    norm.includes('fumante')
  ) {
    return 'REGRAS';
  }

  if (
    norm.includes('theatro da paz') || 
    norm.includes('docas') || 
    norm.includes('estacao das docas') || 
    norm.includes('ver o peso') || 
    norm.includes('basilica') || 
    norm.includes('nazare') || 
    norm.includes('turismo') || 
    norm.includes('passeio') || 
    norm.includes('pontos turisticos')
  ) {
    return 'TURISMO';
  }

  if (
    norm.includes('hostel') || 
    norm.includes('sobre') || 
    norm.includes('belem') || 
    norm.includes('quem somos')
  ) {
    return 'FAQ';
  }

  return 'DESCONHECIDO';
}

const STOP_WORDS = new Set([
  'a', 'o', 'as', 'os', 'um', 'uma', 'uns', 'umas', 'de', 'do', 'da', 'dos', 'das',
  'em', 'no', 'na', 'nos', 'nas', 'por', 'pelo', 'pela', 'pelos', 'pelas', 'para',
  'com', 'sem', 'sob', 'sobre', 'e', 'ou', 'mas', 'se', 'que', 'qual', 'quais',
  'onde', 'como', 'quando', 'quanto', 'quantos', 'quanta', 'quantas', 'quem',
  'voce', 'voces', 'ele', 'ela', 'eles', 'elas', 'nos', 'eu', 'tu', 'seu', 'sua',
  'seus', 'suas', 'meu', 'minha', 'meus', 'minhas', 'esse', 'essa', 'esses', 'essas',
  'este', 'esta', 'estes', 'estas', 'aquele', 'aquela', 'aqueles', 'aquelas', 'isto',
  'isso', 'aquilo', 'tem', 'ter', 'têm', 'ha', 'ser', 'estar', 'esta', 'estao',
  'foi', 'era', 'sao', 'muito', 'pouco', 'mais', 'menos', 'bem', 'mal', 'ja', 'ainda'
]);

// Local deterministic RAG retrieval
export function retrieveRelevantChunks(query: string, topK: number = TOP_K): KnowledgeChunk[] {
  const normQuery = normalizeText(query);
  const rawTokens = normQuery.split(/\s+/);
  const queryTokens = rawTokens.filter(t => t.length >= 3 && !STOP_WORDS.has(t));

  if (queryTokens.length === 0) {
    return [];
  }

  const scoredChunks = BASE_HOSTEL_KNOWLEDGE.map(chunk => {
    let score = 0;
    const normTitle = normalizeText(chunk.title);
    const normContent = normalizeText(chunk.content);
    const normCategory = normalizeText(chunk.category);
    const titleWords = normTitle.split(/\s+/);
    const contentWords = normContent.split(/\s+/);

    for (const token of queryTokens) {
      // 1. Direct title whole-word match
      if (titleWords.includes(token)) score += 8;
      else if (normTitle.includes(token)) score += 4;

      // 2. Direct category match
      if (normCategory === token) score += 6;

      // 3. Keyword matches
      for (const kw of chunk.keywords) {
        const normKw = normalizeText(kw);
        const kwWords = normKw.split(/\s+/);
        if (normKw === token || normQuery.includes(normKw)) {
          score += 6;
        } else if (kwWords.includes(token)) {
          score += 4;
        }
      }

      // 4. Exact word in content
      if (contentWords.includes(token)) {
        score += 2;
      }
    }

    return { chunk, score };
  });

  // Strict threshold: score must be >= 4 to be considered relevant
  const relevant = scoredChunks
    .filter(item => item.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map(item => item.chunk);

  return relevant;
}

export function buildWhatsAppLink(userMessage: string): string {
  const safeMessage = (userMessage || '').trim().slice(0, 100);
  const text = safeMessage
    ? `Olá! Vim pelo Concierge do site do Base Hostel. Gostaria de tirar uma dúvida sobre: ${safeMessage}`
    : `Olá! Vim pelo Concierge do site do Base Hostel e gostaria de atendimento.`;
  return `https://wa.me/${WHATSAPP_OFFICIAL_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const STRICT_SYSTEM_PROMPT = `Você é o Concierge Base, assistente virtual oficial do Base Hostel em Belém do Pará.

REGRAS RÍGIDAS DE ATUAÇÃO:
1. Responda perguntas sobre o hostel SOMENTE com base no CONTEXTO OFICIAL fornecido nesta requisição.
2. NUNCA invente informações, preços, tarifas, disponibilidade de quartos/camas, promoções ou regras.
3. Se o usuário perguntar de valores, preços, disponibilidade ou reserva, informe que essas consultas e fechamentos ocorrem exclusivamente em tempo real pelo motor oficial HQBeds.
4. Se a informação solicitada NÃO estiver no contexto fornecido, diga de forma educada e acolhedora que não possui essa confirmação no momento e ofereça atendimento humano via WhatsApp.
5. Seja conciso, natural, cordial e objetivo (máximo de 2 a 3 frases). Evite textos longos ou robóticos.`;

export async function processConciergeMessage(params: {
  message: string;
  history?: { role: string; parts: { text: string }[] }[];
  clientIp?: string;
}): Promise<ConciergeResponse> {
  const rawMessage = (params.message || '').trim();

  if (!rawMessage) {
    return {
      text: 'Olá! Como posso ajudar você a conhecer o Base Hostel hoje?',
      message: 'Olá! Como posso ajudar você a conhecer o Base Hostel hoje?',
      intent: 'FAQ',
      action: { type: 'NONE', label: '' }
    };
  }

  // 1. Sanitize & Truncate Input
  const message = rawMessage.slice(0, MAX_INPUT_CHARS);

  // 2. Rate Limit Check
  if (!checkRateLimit(params.clientIp || 'global')) {
    return {
      text: 'Muitas mensagens em sequência. Por favor, aguarde um instante ou fale diretamente com a equipe pelo WhatsApp!',
      message: 'Muitas mensagens em sequência. Por favor, aguarde um instante ou fale diretamente com a equipe pelo WhatsApp!',
      intent: 'ATENDIMENTO_HUMANO',
      action: {
        type: 'WHATSAPP',
        label: 'Falar no WhatsApp',
        url: buildWhatsAppLink(message)
      }
    };
  }

  // 3. Classify Intent
  const intent = classifyIntent(message);

  // Direct fast path for Pricing / Availability / Booking
  if (intent === 'PRECO' || intent === 'DISPONIBILIDADE' || intent === 'RESERVA') {
    const responseText = 'Para consultar valores em tempo real, disponibilidade exata de quartos e garantir sua reserva, acesse nosso motor oficial HQBeds:';
    return {
      text: responseText,
      message: responseText,
      intent,
      action: {
        type: 'BOOKING',
        label: 'Ver Preços e Disponibilidade',
        url: HQBEDS_OFFICIAL_URL
      }
    };
  }

  // Direct fast path for Human Support
  if (intent === 'ATENDIMENTO_HUMANO') {
    const responseText = 'Você pode falar diretamente com nossa equipe de atendimento no WhatsApp para tirar dúvidas personalizadas:';
    return {
      text: responseText,
      message: responseText,
      intent,
      action: {
        type: 'WHATSAPP',
        label: 'Continuar no WhatsApp',
        url: buildWhatsAppLink(message)
      }
    };
  }

  // 4. Retrieve RAG Chunks (Top K <= 3)
  const chunks = retrieveRelevantChunks(message, TOP_K);

  // If no chunks match, fallback safely without hallucinating
  if (chunks.length === 0) {
    const responseText = 'Não encontrei essa informação específica em nossa base oficial. Se preferir, nossa equipe pode te ajudar agora mesmo pelo WhatsApp:';
    return {
      text: responseText,
      message: responseText,
      intent: 'DESCONHECIDO',
      action: {
        type: 'WHATSAPP',
        label: 'Tirar Dúvida no WhatsApp',
        url: buildWhatsAppLink(message)
      }
    };
  }

  // 5. Truncate History to MAX_HISTORY_MESSAGES
  const rawHistory = params.history || [];
  const validHistory = rawHistory
    .filter(item => item && (item.role === 'user' || item.role === 'model') && Array.isArray(item.parts))
    .slice(-MAX_HISTORY_MESSAGES);

  // 6. Build Context String
  const contextString = chunks
    .map((c, i) => `[Fonte ${i + 1}: ${c.title}]\n${c.content}`)
    .join('\n\n');

  // 7. Execute Gemini with Fallback
  const geminiApiKey = process.env.GEMINI_API_KEY;
  const configuredModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  if (!geminiApiKey) {
    // Graceful demo response using top retrieved chunk
    const responseText = `${chunks[0].content} Para reservas oficiais e disponibilidade, você também pode consultar o sistema HQBeds.`;
    return {
      text: responseText,
      message: responseText,
      intent,
      action: {
        type: 'BOOKING',
        label: 'Ver Disponibilidade',
        url: HQBEDS_OFFICIAL_URL
      }
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const userPromptWithContext = `CONTEXTO OFICIAL DO BASE HOSTEL:\n${contextString}\n\nPERGUNTA DO VISITANTE: ${message}`;

    let response: any;
    try {
      response = await ai.models.generateContent({
        model: configuredModel,
        contents: [
          ...validHistory,
          { role: 'user', parts: [{ text: userPromptWithContext }] }
        ],
        config: {
          systemInstruction: STRICT_SYSTEM_PROMPT,
          maxOutputTokens: MAX_OUTPUT_TOKENS,
        }
      });
    } catch (primaryModelError) {
      console.warn(`[ConciergeEngine] Falha com modelo ${configuredModel}, tentando fallback gemini-2.5-flash:`, primaryModelError);
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          ...validHistory,
          { role: 'user', parts: [{ text: userPromptWithContext }] }
        ],
        config: {
          systemInstruction: STRICT_SYSTEM_PROMPT,
          maxOutputTokens: MAX_OUTPUT_TOKENS,
        }
      });
    }

    // Server-side telemetry
    if (response.usageMetadata) {
      console.info(`[ConciergeEngine] Telemetria: model=${configuredModel}, promptTokens=${response.usageMetadata.promptTokenCount}, candidateTokens=${response.usageMetadata.candidatesTokenCount}`);
    }

    const outputText = response.text || chunks[0].content;

    return {
      text: outputText,
      message: outputText,
      intent,
      action: {
        type: 'BOOKING',
        label: 'Ver Disponibilidade no HQBeds',
        url: HQBEDS_OFFICIAL_URL
      }
    };
  } catch (error) {
    console.error('[ConciergeEngine] AI Execution Error:', error);
    const fallbackText = `${chunks[0].content} Dúvidas adicionais podem ser tiradas com nossa equipe no WhatsApp.`;
    return {
      text: fallbackText,
      message: fallbackText,
      intent,
      action: {
        type: 'WHATSAPP',
        label: 'Falar no WhatsApp',
        url: buildWhatsAppLink(message)
      }
    };
  }
}
