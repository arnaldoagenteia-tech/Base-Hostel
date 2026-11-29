# 📜 HISTÓRICO DE VERSÕES (VERSION HISTORY) — BASE HOSTEL

Documento oficial de versionamento e registro de mudanças (*Changelog*) do projeto **Base Hostel** (Belém - PA).

---

## 🏷️ Resumo das Versões

| Versão | Data | Commit | Descrição Principal |
|---|---|---|---|
| **v1.7.0** | 29/11/2026 | `7118629` | Páginas Legais Completas (Termos de Uso, Regras da Casa, Cancelamento, LGPD e Dados CNPJ) |
| **v1.6.0** | 29/11/2026 | `19b77d3` | Animações de Identidade Visual (Hero Rotativo, Cards em Cascata, Carimbos e Mapa de Dicas Interativo) |
| **v1.5.0** | 26/09/2026 | `1f9d714` | Carrossel Móvel Interativo, Anti-Jitter Layout & Responsividade Full |
| **v1.4.0** | 26/09/2026 | `8ee6429` | Seção visual de Prova Social Google ("Quem se hospeda recomenda") |
| **v1.3.0** | 26/09/2026 | `1a97829` | Motor Concierge RAG Determinístico, Gemini Econômico & Handoff WhatsApp |
| **v1.2.0** | 26/09/2026 | `1d2b3dc` | Botão Flutuante de Conversão WhatsApp & Roadmap Estratégico |
| **v1.1.0** | 26/09/2026 | `b9d6c2a` | Dados Oficiais de Belém (Batista Campos, Google Maps Iframe, Contatos) |
| **v1.0.0** | 26/09/2026 | `7d63574` | Deploy em Produção Netlify Edge, Serverless Functions & Pipeline de Assets |
| **v0.1.0** | 26/09/2026 | `a181af0` | Estrutura Inicial do Projeto (React 19, Vite 8, Tailwind CSS v4) |

---

## 🚀 Detalhamento por Versão

### [v1.7.0] — 2026-11-29
#### ⚖️ Compliance Legal, Conversões & Performance de Anúncios (Fases 1, 1.1, 1.2, 1.3 e 1.4)
- **Otimização de Mídia (WebP & LCP):**
  - Todas as 4 fotos do hostel convertidas de JPEG para WebP (redução de 3.6 MB para 550 KB, -85% de peso de imagem).
  - LCP Prioritário no Hero (`fetchPriority="high"`, `loading="eager"`, `decoding="async"`).
  - Lazy loading assíncrono em todas as demais imagens (`loading="lazy"`, `decoding="async"`).
  - Script permanente e automatizado `scripts/converter-imagens.mjs` com comando `npm run imagens` via lib `sharp`.
- **Rastreamento de Conversões & Encaminhamento UTM (`src/lib/track.ts`):**
  - Mapeamento determinístico de cliques em motor de reservas (`click_reservar`) e WhatsApp (`click_whatsapp`) enviado com segurança ao `window.dataLayer`.
  - Atributos `data-track` em todos os 5 links HQBeds e 3 links WhatsApp.
  - Utilitário `buildHqBedsUrl()` que captura parâmetros de campanha (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid`) da URL atual e os anexa ao link de reservas sem duplicação.
- **Páginas Legais Estáticas:**
  - `public/privacidade.html`: Política de Privacidade de acordo com a LGPD (Lei nº 13.709/2018), com direitos do titular (Art. 18), bases legais, dados de atendimento e e-mail oficial do encarregado (`jorgeneto.j@gmail.com`).
  - `public/termos.html`: Termos de Uso e Condições Gerais de Estadia detalhando horários de check-in (14h) e check-out (12h), taxas de chegada antecipada, regras de silêncio (22h às 7h), política de não fumantes, regras para crianças, pets sob autorização prévia e política de cancelamento transparente com link direto para HQBeds.
  - `public/robots.txt`: Arquivo padrão de indexação para buscadores (`User-agent: *\nAllow: /`).
- **Rodapé & Dados Cadastrais Oficiais:**
  - Inclusão dos dados corporativos completos no rodapé e páginas legais: `Base Hostel Casarao Figueiredo LTDA · CNPJ 62.329.382/0001-59`.
  - Links do rodapé ativados com destinos reais e funcionais (Menu interno, Check-in/Check-out, Termos, Privacidade, Cancelamento HQBeds, WhatsApp e E-mail).
  - Responsividade rigorosa em 375px sem overflow ou scroll horizontal.

---

### [v1.6.0] — 2026-11-29
#### 🎨 Identidade Visual & Animações Interativas (Fases 2, 3, 4 e 5)
- **Hero Dinâmico:** Animação com texto rotativo destacando proximidades culturais ("ao lado da Praça da República", "a passos do Theatro da Paz", "no centro cultural de Belém", "perto de tudo em Belém") com largura reservada anti-CLS.
- **Cards de Acomodação em Cascata:** Transições escalonadas na rolagem com hook customizado `useReveal`.
- **Carimbos de Comodidades:** Efeito visual de carimbo de passaporte nos selos de Wi-Fi, Café da Manhã, Cozinha Social e Batista Campos.
- **Mapa de Dicas Locais Interativo (`MapaDicas.tsx`):**
  - Mapa ilustrativo em SVG reproduzindo o traçado urbano real do centro de Belém (Av. Nazaré, Av. Presidente Vargas, Rua Gama Abreu, Tv. Padre Eutíquio).
  - 6 Pins interativos com balões de dicas culturais e gastronômicas: Theatro da Paz, Café Tiquin, Estação das Docas, Mercado Ver-o-Peso, Shopping Pátio Belém e Basílica Santuário de Nazaré.
  - Suporte nativo a acessibilidade com respeito a `prefers-reduced-motion`.

---

### [v1.5.0] — 2026-09-26
#### 📱 Responsividade & UI Mobile
- **Carrossel Interativo de Fotos (`GallerySection`):**
  - No mobile e tablet: slider com navegação por setas com efeito *glassmorphism*, indicadores de posição (*dots*), contador de slides (`1 / 4`) e legendas contextuais de cada ambiente.
  - No desktop: preservado o layout Bento Grid amplo de 4 quadros com animações no *hover*.
- **Correção de Overflow & Anti-Jitter:**
  - Contenção global de largura em `html`, `body` e `#root` (`overflow-x: hidden; width: 100%; box-sizing: border-box`).
  - Eliminação de deslocamentos negativos de margem que causavam oscilação horizontal e corte do logo/cabeçalho no mobile.
  - Modal do Concierge IA e botão flutuante de WhatsApp ajustados para bounds seguros em telas compactas.
- **Grids Adaptativos:** Ajustes de breakpoints (`sm:`, `md:`, `lg:`, `xl:`) em todas as seções (Hero, Barra de Busca, Acomodações, Comodidades, Localização, Prova Social, FAQ e Rodapé).

---

### [v1.4.0] — 2026-09-26
#### 🌟 Adicionado
- Componente `GoogleReviewsSection.tsx` posicionado estrategicamente entre Localização e FAQ.
- Layout de reputação da marca: classificação de estrelas, identificador oficial "Base Hostel no Google" e CTA "Ver avaliações no Google" com link para Google Maps.
- Estrutura de *props* tipada (`rating`, `userRatingCount`, `reviews`, `googleMapsUri`) pronta para futura integração com a Google Places API sem risco de quebra.
- Preservação da regra de integridade de dados (zero notas ou depoimentos fictícios hardcoded).

---

### [v1.3.0] — 2026-09-26
#### 🧠 Arquitetura RAG & IA
- **Base de Conhecimento Estruturada (`baseHostelKnowledge.ts`):** 10 chunks auditados com dados 100% comprovados do Base Hostel.
- **Motor Concierge RAG Local (`conciergeEngine.ts`):**
  - Algoritmo determinístico de busca semântica com remoção de stop-words em português.
  - Limite estrito de relevância (`score >= 4`) e `TOP_K = 3`.
  - Classificador determinístico de intenções (`PRECO`, `DISPONIBILIDADE`, `RESERVA`, `ATENDIMENTO_HUMANO`, `LOCALIZACAO`, etc.).
  - Controle de custos: `MAX_INPUT_CHARS = 300`, `MAX_HISTORY_MESSAGES = 4`, `MAX_OUTPUT_TOKENS = 220`.
  - Rate limiting *best-effort* em memória por IP (8 req/min).
- **Handoff Inteligente:** Botões contextuais de ação no chat (`[ Ver Preços e Disponibilidade ]` ➔ HQBeds e `[ Continuar no WhatsApp ]` ➔ Deep link com encoding seguro).
- **Modelo Econômico:** Configuração centralizada por `GEMINI_MODEL` com fallback seguro em camadas.
- **Suíte de Testes:** 18 testes automatizados em `test/concierge.test.ts` cobrindo RAG, intents, segurança e limites.

---

### [v1.2.0] — 2026-09-26
#### 💬 Conversão & Documentação
- **Botão Flutuante de WhatsApp:** Componente fixo no canto inferior direito (`#25D366`), responsivo e empilhado com o Concierge IA.
- **Deep Link de Contato:** Link formatado para `(91) 98550-7873` com mensagem pré-preenchida.
- **Links de Rodapé:** Atualização dos canais de contato no footer com link direto para WhatsApp e chamada telefônica.
- **Roadmap:** Criação do documento estratégico [ROADMAP.md](file:///Users/arnaldooliveira_1/Library/Mobile%20Documents/com~apple~CloudDocs/Projetos%20Code/Base%20Hostel/Base-Hostel/ROADMAP.md) com 7 fases detalhadas.

---

### [v1.1.0] — 2026-09-26
#### 📍 Localização & Conteúdo Oficial
- **Localização Oficial:** Integração do endereço confirmado (`Rua Gama Abreu, 138 - Batista Campos, Belém - PA`).
- **Mapa Interativo:** Iframe do Google Maps incorporado na seção de localização.
- **Pontos Turísticos Próximos:** Badges de proximidade para Theatro da Paz, Estação das Docas, Ver-o-Peso e Basílica de Nazaré.
- **Acomodações:** Adição do Quarto Familiar (capacidade até 4 pessoas) ao lado dos dormitórios misto, feminino e quarto privativo.
- **Comodidades Confirmadas:** Ar-condicionado em todas as opções, café da manhã incluso, Wi-Fi gratuito e cozinha social.

---

### [v1.0.0] — 2026-09-26
#### ☁️ Infraestrutura & Deploy
- **Netlify Edge Deployment:** Configuração de build `npm run build` e diretório de publicação `dist/` via `netlify.toml`.
- **Serverless Backend:** Netlify Serverless Function para `/api/chat` em `netlify/functions/chat.ts`.
- **SPA Routing:** Configuração de regras de fallback `/* -> /index.html 200`.
- **Pipeline de Imagens:** Otimização de assets fotográficos vinculados aos módulos do Vite para evitar 404 em produção.
- **Correção de Dependências:** Resolução de conflitos de peer dependencies no `package.json` (`vite`, `esbuild`, `typescript`).

---

### [v0.1.0] — 2026-09-26
#### 🏗️ Fundação Técnica
- Inicialização do projeto frontend com React 19, TypeScript e Vite 8.
- Configuração do Tailwind CSS v4 e Lucide Icons.
- Design System básico com tokens de cores inspirados no motor oficial HQBeds.
- Estrutura base da Landing Page (Header, Hero, Booking Bar, Sobre, FAQ, Footer).
