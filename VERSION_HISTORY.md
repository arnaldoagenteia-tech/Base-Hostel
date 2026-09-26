# 📜 HISTÓRICO DE VERSÕES (VERSION HISTORY) — BASE HOSTEL

Documento oficial de versionamento e registro de mudanças (*Changelog*) do projeto **Base Hostel** (Belém - PA).

---

## 🏷️ Resumo das Versões

| Versão | Data | Commit | Descrição Principal |
|---|---|---|---|
| **v1.5.0** | 26/09/2026 | `1f9d714` | Carrossel Móvel Interativo, Anti-Jitter Layout & Responsividade Full |
| **v1.4.0** | 26/09/2026 | `8ee6429` | Seção visual de Prova Social Google ("Quem se hospeda recomenda") |
| **v1.3.0** | 26/09/2026 | `1a97829` | Motor Concierge RAG Determinístico, Gemini Econômico & Handoff WhatsApp |
| **v1.2.0** | 26/09/2026 | `1d2b3dc` | Botão Flutuante de Conversão WhatsApp & Roadmap Estratégico |
| **v1.1.0** | 26/09/2026 | `b9d6c2a` | Dados Oficiais de Belém (Batista Campos, Google Maps Iframe, Contatos) |
| **v1.0.0** | 26/09/2026 | `7d63574` | Deploy em Produção Netlify Edge, Serverless Functions & Pipeline de Assets |
| **v0.1.0** | 26/09/2026 | `a181af0` | Estrutura Inicial do Projeto (React 19, Vite 8, Tailwind CSS v4) |

---

## 🚀 Detalhamento por Versão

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
