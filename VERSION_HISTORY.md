# 📜 HISTÓRICO DE VERSÕES (VERSION HISTORY) — BASE HOSTEL

Documento oficial de versionamento e registro de mudanças (*Changelog*) do projeto **Base Hostel** (Belém - PA).

---

## 🏷️ Resumo das Versões

| Versão | Data | Commit | Descrição Principal |
|---|---|---|---|
| **v2.7.0** | 29/12/2026 | `seo-geo` | Pré-renderização da home (conteúdo em HTML rastreável por Google, ChatGPT, Perplexity e Bing), subtítulo "Hostel em Belém do Pará" no H1, títulos das seções otimizados, meta title/description/Open Graph revisados, JSON-LD Hostel completado e `FAQPage`, FAQ ampliado (9 perguntas, respostas no HTML), `robots.txt` com `Allow` explícito para `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`, `Googlebot` e `Bingbot`, galeria unificada e parágrafo "Como chegar" reescrito |
| **v2.6.0** | 29/12/2026 | `diferenciais-tracking` | 3 novos diferenciais nas comodidades (reconhecimento facial, armários com chave, estação de trabalho), fotos novas dos quartos Familiar e Privativo e da estação de trabalho na galeria, FAQ "O hostel é seguro?", `amenityFeature` no JSON-LD, banner de cookies (LGPD) com Google Tag Manager pronto para receber o ID, evento `click_whatsapp` global e seção "Cookies e publicidade" na Política de Privacidade |
| **v2.5.2** | 27/12/2026 | `admin-emails` | Adicionado `basehostel138@gmail.com` em `ADMIN_EMAILS` no `wrangler.toml` e ajustado middleware `/api/admin/*` para retornar `403` (`"Este e-mail não tem permissão para o painel"`) em vez de `401` quando autenticado no Access mas fora da lista |
| **v2.5.1** | 14/12/2026 | `aviso-cafe` | Tabela de diárias (`107fb6b`) retirada a pedido do cliente e substituída por faixa discreta sobre o café da manhã opcional (`R$ 25 por pessoa/dia, 7h30 às 10h`) abaixo dos cards de Acomodações |
| **v2.4.5** | 13/12/2026 | `6ebb8d9` | Galeria "Viva a Experiência Base" expandida de 4 para 8 fotos reais com variantes responsivas (`640w`/`1024w`/`1600w`), grid 4×2 no desktop, carrossel `scroll-snap` no celular e Lighthouse Mobile 97 (`CLS 0`) |
| **v2.4.4** | 13/12/2026 | `a4ede34` | Atualização do horário do café da manhã de `7h às 10h` para `7h30 às 10h` em `src/App.tsx` (apresentação, comodidades e FAQ) e `src/data/knowledge/baseHostelKnowledge.ts` |
| **v2.4.3** | 13/12/2026 | `2a169e2` | Correção urgente do café da manhã: explicitado como opcional e pago à parte (`R$ 25 por pessoa/dia`, `7h às 10h`, não incluso na diária) no card de comodidades, texto de apresentação, FAQ e `baseHostelKnowledge.ts`; removido dos cards de acomodações |
| **v2.4.2** | 09/12/2026 | `6157ea8` | Nova apresentação da seção de avaliações do Google (dados em `src/data/avaliacoes.ts`, nota 5,0 em destaque, selo "AVALIAÇÕES NO GOOGLE", carrossel por toque no celular, CTAs "Avaliar no Google" e "Ver todas no Google") + pergunta de check-in/recepção no FAQ |
| **v2.4.1** | 09/12/2026 | `c3b2e33` | Fase 11 (Parte A) — Informações confirmadas pelo cliente: cards Café da manhã (`7h às 10h · à parte`) e Lavanderia paga, horário de recepção (`7h às 19h`) em `termos.html` e `priceRange` no JSON-LD `Hostel` |
| **v2.4.0** | 09/12/2026 | `02465e7` | Fase 10-G — SEO do Guia "O que fazer" (páginas SSR por dica e categoria, JSON-LD `Event`/`TouristAttraction`/`BreadcrumbList`/`ItemList`, sitemap dinâmico `/sitemap-guia.xml`, categoria Temporada, evento anual e novos campos no `/admin`) |
| **v2.3.1** | 09/12/2026 | `f9f981e` | Ajustes de copy no Hero/rodapé/meta (`fda0f0f`, `63a1fa4`) e cards de comodidades (Lavanderia, Ar-condicionado em grid 3×2 e Café da Manhã sem "incluso") |
| **v2.3.0** | 08/12/2026 | `a065e04` | Fase 9 — SEO Técnico (`404.html`, canonical, Open Graph/Twitter Card, imagem OG 1200×630, `sitemap.xml`, `robots.txt`, JSON-LD `Hostel` e proteção `pages.dev`) |
| **v2.2.0** | 07/12/2026 | `884ab70` | Fase 8 — Performance Mobile (Fotos responsivas `srcSet`/`sizes`, preload do Hero, `width`/`height`; Lighthouse 88 → 95) |
| **v2.1.0** | 07/12/2026 | `8ff52cf` | Fase 7 — Fotos Reais do Hostel (10 posições atualizadas com fotos reais otimizadas em WebP) |
| **v2.0.0** | 07/12/2026 | `e19df40` | Guia "O que fazer em Belém" + Painel `/admin` (Fases G1–G4: D1, KV, Cloudflare Access JWT, `/o-que-fazer` e `/admin`) |
| **v1.9.0** | 29/11/2026 | `391a76b` | Preparação Cloudflare Pages, Site 100% Estático (Flag Concierge, Headers de Segurança, Node 22) |
| **v1.8.0** | 29/11/2026 | `46439e9` | Identidade Visual Oficial (Manual de Marca v1.0, Poppins, Paleta Grafite/Menta/Amarelo/Lilás, Avaliações Google) |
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

### [v2.5.2] — 2026-12-27
#### 🔐 Permissão de E-mails no Painel `/admin`
- **E-mail adicionado**: `basehostel138@gmail.com` incluído em `ADMIN_EMAILS` no `wrangler.toml`.
- **Tratamento de acesso negado**: `functions/api/admin/_middleware.ts` agora retorna `403` (`email_sem_permissao`) com a mensagem `"Este e-mail não tem permissão para o painel"` quando o usuário está autenticado no Cloudflare Access mas fora de `ADMIN_EMAILS`, evitando o falso aviso de sessão expirada (`401`) no frontend (`src/admin/api.ts`).

### [v2.5.1] — 2026-12-14
#### ☕ Retirada da Tabela de Diárias e Faixa de Aviso do Café da Manhã
- **Reversão da tabela de diárias (`107fb6b`):** removidos seção `DiariasSection`, `src/data/diarias.ts` e item "Diárias" do menu a pedido do cliente (branch `tabela-diarias` preservada no histórico), com restauração do `priceRange` (`R$ 95 – R$ 150`) em `index.html`.
- **Faixa discreta em Acomodações (`src/App.tsx`):** adicionada faixa em menta claro (`#E8FFF0`) com ícone `Coffee` logo abaixo dos cards de quartos informando: *"Café da manhã opcional: R$ 25 por pessoa/dia, das 7h30 às 10h. Pode ser incluído na reserva ou solicitado na recepção."*

### [v2.4.5] — 2026-12-13
#### 🖼️ Galeria "Viva a Experiência Base" — 8 Fotos Reais (`6ebb8d9`)
- **Novas fotos e variantes (`src/assets/images/reais/`, `scripts/gerar-variantes.mjs`, `src/lib/responsiveImages.ts`):**
  - Adicionadas `recepcao.webp`, `cozinha-completa.webp`, `quarto-luz-leitura.webp` e `vestiario-chuveiros.webp` (`1200×1600`) e geradas variantes responsivas `640w`/`1024w`/`1600w` para elas e para `lockers`, `vestiario` e `recepcao-escada`.
- **Galeria (`src/App.tsx`):**
  - Expandida de 4 para 8 fotos na ordem: *Sala de estar*, *Cozinha compartilhada*, *Quartos*, *Pátio*, *Guarda-volumes*, *Vestiário*, *Recepção* e *Pátio à noite*, com legendas sobrepostas, `alt` descritivos em português, `srcSet`/`sizes`, `loading="lazy"` e `aspect-[4/3]`.
  - Desktop em grid equilibrado `4×2` (`md:grid-cols-2 lg:grid-cols-4`) e celular em carrossel horizontal nativo com `scroll-snap`.
  - Performance mobile validada no preview Cloudflare Pages: **97** (`LCP 2,3–2,4 s`, `CLS 0`).

### [v2.4.4] — 2026-12-13
#### ⏰ Horário do Café da Manhã (`7h30 às 10h`)
- Atualizado o horário do café da manhã de `7h às 10h` para `7h30 às 10h` (mantendo `R$ 25 por pessoa/dia`, não incluso na diária) no texto de apresentação, card de comodidades e FAQ em `src/App.tsx`, além de `src/data/knowledge/baseHostelKnowledge.ts`.

### [v2.4.3] — 2026-12-13
#### ☕ Correção de Informação — Café da Manhã Pago à Parte
- **Card de Comodidades (`src/App.tsx`):**
  - Atualizado para `"R$ 25 por pessoa/dia · servido das 7h às 10h · não incluso na diária"`.
- **Cards de Acomodações e Apresentação (`src/App.tsx`):**
  - Removido café da manhã da lista de `features` dos quartos Coletivo Misto, Privativo Casal e Familiar.
  - Texto de apresentação ajustado para explicitar café da manhã opcional (pago à parte, das 7h às 10h).
- **FAQ da Home (`src/App.tsx`):**
  - Adicionada pergunta `"O café da manhã está incluso na diária?"` com resposta detalhada (`R$ 25 por pessoa/dia`, `7h às 10h`, opcional).
  - Pergunta anterior ajustada para `"O hostel tem ar-condicionado e Wi-Fi?"`.
- **Base de Conhecimento (`src/data/knowledge/baseHostelKnowledge.ts`):**
  - Atualizadas as menções de café da manhã para o valor e horário corretos.

### [v2.4.2] — 2026-12-09
#### ⭐ Avaliações do Google (Visual) + FAQ de Recepção
- **Dados centralizados (`src/data/avaliacoes.ts`):**
  - Extraídos nota (`5,0`), total (`32`), data de referência (`nov/2026`), links do Google e lista `REVIEWS_GOOGLE` para facilitar futuras atualizações.
- **Seção de Avaliações (`src/components/GoogleReviewsSection.tsx`):**
  - Selo atualizado para **"AVALIAÇÕES NO GOOGLE"**; topo com nota **5,0** em destaque, 5 estrelas, selo/ícone SVG inline do Google e **"32 avaliações no Google"**.
  - Dois CTAs acessíveis: **"Avaliar no Google"** (`click_avaliar_google`) e **"Ver todas no Google"** (`click_avaliacoes_google`).
  - Comentários em carrossel horizontal com `scroll-snap` no celular e grid responsivo no desktop, sem bibliotecas ou scripts de terceiros.
- **FAQ da Home (`src/App.tsx`):**
  - Adicionada a pergunta `"Qual o horário de check-in e da recepção?"` com horários de check-in (14h), check-out (12h) e recepção (7h às 19h, com orientação via WhatsApp fora desse horário).

### [v2.4.1] — 2026-12-09
#### ✅ Fase 11 (Parte A) — Informações confirmadas pelo cliente
- **Cards de Comodidades (`src/App.tsx`):**
  - **Café da manhã:** atualizado para `"Servido das 7h às 10h · à parte"` (ícone `Coffee`, sem valores).
  - **Lavanderia paga:** título ajustado sem valores, mantendo o grid 3×2 alinhado (6 cards).
- **Horário de Recepção (`public/termos.html`):**
  - Adicionado na seção `3. Horários de Check-in e Check-out`: `"Recepção das 7h às 19h. Chegadas fora desse horário: combine antes com a equipe pelo WhatsApp."`
- **Dados Estruturados (`index.html`):**
  - Adicionado `"priceRange": "R$ 95 – R$ 150"` no JSON-LD `Hostel` (validado).

### [v2.4.0] — 2026-12-09
#### 🗺️ Fase 10-G — SEO do Guia "O que fazer" (`cb1c377`, `c1395e5`, `a56e433`, `562ac45`, `02465e7`)
- **Banco D1 (`migrations/0003_guia_seo.sql` e `0004_temporada.sql`):**
  - Novos campos em `itens`: `slug` (índice único parcial), `texto_longo`, `local_nome` e `evento_anual` (`0`/`1`), além da categoria `Temporada` (`temporada`) e script reutilizável `scripts/backfill-slugs.mjs`.
- **Painel `/admin` e APIs:**
  - Campos de endereço da página (gerado automaticamente em item novo, editável com aviso em item existente), `local_nome`, `texto_longo` (até 5.000 caracteres) e caixa `Evento anual (acontece todo ano)` para eventos/passeios.
  - Validação de unicidade de `slug`, bloqueio de colisão com `categorias.slug`, `MAX_JSON_BYTES = 32 KB` e exposição de `slug`/`evento_anual` em `/api/guia`.
- **Páginas SSR (`/o-que-fazer/[slug]` e `/o-que-fazer/`):**
  - HTML pronto no servidor via Cloudflare Pages Functions (`functions/o-que-fazer/[slug].ts` e `functions/_lib/guiaHtml.ts`) com logo `/logo-grafite.svg`, fonte Poppins local (`public/fonts/`), `escapeHtml()`, meta tags/canonical/Open Graph, faixa compacta para itens sem foto e bloco fixo **"Fique perto: reserve no Base Hostel"**.
  - Regras de ciclo de vida: rascunho/inexistente → `404` (`404.html`); arquivado → `410 Gone` (`noindex`); evento comum expirado → `200` (`noindex, follow` + aviso); evento anual passado → `200` indexável com aviso `"Próxima edição: em breve. Acompanhe por aqui."` e sem JSON-LD `Event`; categoria vazia → `200` (`noindex, follow`); `/o-que-fazer/` → `301` para `/o-que-fazer`.
- **Dados Estruturados e Sitemap Dinâmico:**
  - JSON-LD com dados reais (`Event`, `TouristAttraction`, `BreadcrumbList` e `ItemList`).
  - Sitemap dinâmico `/sitemap-guia.xml` (somente categorias com itens ativos e itens publicados ativos/anuais), `public/sitemap-pages.xml` e `public/sitemap.xml` convertido em `<sitemapindex>`, além de links internos nos cards de `/o-que-fazer`.

### [v2.3.1] — 2026-12-09
#### ✨ Ajustes de Copy e Comodidades (`fda0f0f`, `63a1fa4`, `f9f981e`)
- **Hero, rodapé e metadados:** atualização de copy ("viva essa experiência"), ajuste do pin do mapa e metadados em `index.html`.
- **Cards de Comodidades (`src/App.tsx`):**
  - Subtítulo de **Café da Manhã** alterado para `"Para começar bem o dia"` (removido `"incluso"`).
  - Adicionados cards **Lavanderia** (`WashingMachine`) e **Ar-condicionado** (`AirVent`) com grid equilibrado `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (6 cards).

### [v2.3.0] — 2026-12-08
#### 🔎 SEO Técnico (Fase 9)
- **Página 404 própria (`public/404.html`):**
  - Página leve em `pt-BR` com identidade visual do Base Hostel, `<meta name="robots" content="noindex">`, favicon, `theme-color` e botão "Voltar ao início".
  - URLs inexistentes agora retornam HTTP `404` real no Cloudflare Pages (confirmado que não há rotas internas de SPA).
- **Canonical, Open Graph & Twitter Card:**
  - Tags `<link rel="canonical">` absolutas, Open Graph completo (`og:title`, `og:description`, `og:url`, `og:type`, `og:locale`, `og:site_name`, `og:image`), `twitter:card` (`summary_large_image`), `theme-color` e favicons conferidos em todas as páginas públicas (`index.html`, `o-que-fazer.html`, `public/privacidade.html` e `public/termos.html`).
  - Imagem OG `public/og/base-hostel-og.jpg` (1200×630, ~99 KB) gerada a partir de `hero-fachada.webp`.
  - `/o-que-fazer`: `<title>` atualizado para `"O que fazer em Belém — agenda e dicas | Base Hostel"`, meta description de 130 caracteres e conteúdo inicial (`<h1>` + parágrafo introdutório) no HTML antes do JavaScript.
- **Indexação (`sitemap.xml`, `robots.txt` e `_headers`):**
  - Criação de `public/sitemap.xml` com apenas URLs públicas canônicas (`/`, `/o-que-fazer`, `/privacidade`, `/termos`).
  - Atualização de `public/robots.txt` com `Disallow: /admin`, `Disallow: /api/` e `Sitemap: https://basehostel.com.br/sitemap.xml`.
  - Regra `https://:project.pages.dev/*` com `X-Robots-Tag: noindex` adicionada em `public/_headers`.
- **Dados Estruturados (JSON-LD):**
  - Bloco `application/ld+json` (`@type: "Hostel"`) adicionado em `index.html` usando somente dados reais do projeto (`name`, `legalName`, `url`, `image`, `telephone`, `email`, `address`, `checkinTime`, `checkoutTime` e `identifier` com CNPJ). Pendentes para inclusão futura: `geo`, `priceRange` e `sameAs`.
- **Validação:**
  - Lighthouse mobile SEO: **100**; Performance mantida equivalente à `main` (mediana de 3 execuções: `main` 90 vs `seo` 89, CLS `0.000`).

---

### [v2.2.0] — 2026-12-07
#### ⚡ Performance Mobile (Fase 8)
- **Fotos Responsivas (`srcSet` / `sizes`):**
  - Criação do script reutilizável `scripts/gerar-variantes.mjs` (via `sharp`) gerando variantes `640w`, `1024w` e `1600w` em `src/assets/images/reais/variantes/` para as 10 fotos usadas no site (originais preservados).
  - Mapa centralizado em `src/lib/responsiveImages.ts` com `sizes` específico por posição (Hero `100vw`, Sobre `50vw/100vw`, Cards de quarto `25vw/50vw/100vw`, Galeria `50vw`/`25vw`).
- **Preload do Hero:**
  - Plugin Vite `heroPreloadPlugin()` em `vite.config.ts` injetando `<link rel="preload" as="image" fetchpriority="high">` com `imagesrcset` e `imagesizes` idênticos ao `<img>` do Hero **somente** em `index.html` (evitando download duplicado).
- **Estabilidade de Layout (`width`/`height`):**
  - Atributos `width` e `height` explícitos adicionados em todas as `<img>` da Home (`src/App.tsx`) e de `/o-que-fazer` (`src/guia/GuiaCard.tsx`).
  - Peso `300` (`@fontsource/poppins/300.css`) mantido por estar em uso via `font-light`.
- **Resultados Lighthouse Mobile (mediana de 3 execuções):**
  - Home (`/`): Score **88 → 95**, LCP **3.80 s → 2.80 s** (`-1.00 s`), TBT **30 ms → 15 ms**, CLS **0.000**, peso transferido **1.100 KiB → 683 KiB** (`-38%`).
  - `/o-que-fazer`: Score **98**, LCP **1.98 s**, TBT **0 ms**.

---

### [v2.1.0] — 2026-12-07
#### 📸 Fotos Reais do Hostel (Fase 7)
- Inclusão das 18 fotos reais otimizadas em WebP (sem EXIF/GPS) em `src/assets/images/reais/`.
- Substituição das 10 posições fotográficas em `src/App.tsx` (Hero `hero-fachada.webp` com `object-[center_60%]` e `fetchPriority="high"`, Sobre `patio.webp`, Dormitórios `quarto-coletivo.webp` / `quarto-coletivo-2.webp`, Privativo/Familiar `cama-detalhe.webp` / `quarto-camas-ferro.webp` com `TODO` aguardando fotos definitivas, Galeria `sala-de-estar.webp`, `cozinha.webp`, `quarto-coletivo-3.webp` e `patio-luzes.webp` com legenda "Pátio & Área Externa").
- Textos `alt` descritivos e honestos em pt-BR; `loading="lazy"` em todas as imagens abaixo da dobra; imagens antigas de IA deixadas sem import (não removidas).

---

### [v2.0.0] — 2026-12-07
#### 🗺️ Guia "O que fazer em Belém" + Painel `/admin` (Fases G1–G4)
- **Banco D1 & KV de Fotos (G1):**
  - Configuração de `wrangler.toml` com D1 (`basehostel-guia`, binding `DB`) e KV (`FOTOS`), migrations `0001_guia.sql` e `0002_seed_categorias.sql` (6 categorias iniciais).
  - Endpoints públicos `GET /api/guia` (filtros `tipo`, `categoria`, `periodo`, fuso `America/Belem`, prepared statements, cache 60s) e `GET /api/foto/[key]` (validação por regex, `immutable`, `nosniff`).
  - Página pública `/o-que-fazer` (`o-que-fazer.html` + `src/guia/*`) com chips de período/categoria, cards responsivos, ações "Como chegar", "Quero participar" (WhatsApp) e "Mais informações" com tracking `click_guia`.
- **API Administrativa Protegida (G2):**
  - Middleware `functions/api/admin/_middleware.ts` validando JWT RS256 do Cloudflare Access via `jose` (`aud`, `iss`, `exp`, `email` em `ADMIN_EMAILS`), proteção CSRF por `Origin` e bypass estritamente local via `.dev.vars` (ignorado no git).
  - CRUD completo em `/api/admin/me`, `/api/admin/categorias`, `/api/admin/subcategorias`, `/api/admin/itens` e upload binário `POST /api/admin/foto` (limite 1,5 MB, validação de assinatura WebP/JPEG, limpeza automática de fotos antigas no KV).
- **Painel Mobile `/admin` (G3):**
  - Interface mobile-first em `admin/index.html` + `src/admin/*` (lista com abas Publicados/Rascunhos/Arquivados, formulário com compressão de foto no navegador via Canvas para WebP/JPEG sem EXIF, conversão fixa para `-03:00` e gestão de categorias/subcategorias).
  - Proteção de indexação em `public/robots.txt` (`Disallow: /admin`) e `public/_headers` (`/admin/*` com `X-Robots-Tag: noindex`).
- **Integração no Site Principal (G4):**
  - Links para `/o-que-fazer` adicionados no menu desktop, menu mobile, rodapé e seção `MapaDicas` com rastreamento `click_guia_link`.

---

### [v1.9.0] — 2026-11-29
#### ⚡ Preparação Cloudflare Pages & Arquitetura 100% Estática (Fases M0 e M1)
- **Desativação Temporária do Concierge por Feature Flag:**
  - Criação da flag `const CONCIERGE_ENABLED = import.meta.env.VITE_CONCIERGE_ENABLED === "true";` em `src/App.tsx`.
  - Com a flag desligada por padrão, o botão flutuante e o modal do chat não são montados, eliminando chamadas a `/api/chat` e reduzindo o bundle JavaScript em -4.66 kB (124.65 kB gzip).
  - O código do concierge foi preservado intacto no subcomponente `ConciergeChat` para reativação futura ou transição para a plataforma Zaya.
  - Botão flutuante do WhatsApp preservado exatamente na mesma posição e tracking (`fixed bottom-4 right-4 sm:bottom-6 sm:right-6`), sem espaçamentos vazios ou sobreposição tanto no desktop quanto no mobile (375px).
- **Preparação e Otimização para Cloudflare Pages:**
  - Remoção de `public/_redirects` (evita avisos de loop no Cloudflare Pages; roteamento SPA nativo servindo `index.html` em rotas inexistentes).
  - Criação de `public/_headers` com políticas modernas de segurança HTTP (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`) e cabeçalho de cache imutável de 1 ano para `/assets/*`.
  - Criação de `.node-version` fixando Node 22 para padronização de build no Cloudflare Pages.
  - Validação via build de produção e preview local (páginas estáticas `/privacidade.html`, `/termos.html`, `/robots.txt` e fallback SPA em `/teste`).

---

### [v1.8.0] — 2026-11-29
#### 🎨 Identidade Visual Oficial (Manual de Marca v1.0) & Prova Social Google (Fases 6 e 6.1)
- **Tipografia Oficial Poppins:**
  - Migração de fontes externas do Google Fonts para pacote local `@fontsource/poppins` (pesos 300 Light, 400 Regular, 500 Medium e 600 SemiBold).
  - Configuração de hierarquia tipográfica: 600 para títulos/botões, 500 para subtítulos/etiquetas e 300/400 para textos corridos.
- **Paleta de Cores Oficial:**
  - Tokens Tailwind v4 em `src/index.css` atualizados com a paleta oficial: Grafite (`#2B2B2B`), Menta (`#C4FFD6`), Amarelo (`#F6FF72`), Lilás (`#A8A1FF`), Branco (`#FFFFFF`) e Menta Suave (`#E8FFF0`).
  - Rigor de contraste WCAG AA/AAA: cores de destaque (amarelo, menta, lilás) usadas apenas em fundos, selos, etiquetas e bordas, sempre com texto grafite por cima. Texto branco exclusivo sobre fundo grafite.
  - Indicador de foco acessível `:focus-visible` com anel lilás de 2px e offset.
- **Logo e Favicon Oficiais:**
  - `src/assets/brand/base-hostel-logo.svg`: logo vetorial oficial.
  - Variações `logo-grafite.svg` (para fundos claros/header) e `logo-menta.svg` (para fundo grafite do rodapé).
  - Favicons atualizados em `public/`: `favicon.svg` vetorial, `favicon-32x32.png` e `apple-touch-icon.png` (180x180) gerados via sharp.
- **Seção de Prova Social Google (`src/components/GoogleReviewsSection.tsx`):**
  - Substituição de mocks por 6 avaliações reais e autênticas com nota 5/5 (Rafis M., Jose L., Anna L., Lala S., Ana Clara S., Yas).
  - Avatares com iniciais em círculos coloridos alternando nas cores da marca (menta, lilás, amarelo) com letras em grafite.
  - Resumo oficial: "Nota 5,0 no Google · 32 avaliações (nov/2026)".
  - Botão de ação secundário para ver todas as avaliações no Google Maps (CID `12094250260626824329`) com telemetria `data-track="avaliacoes-google"`.
  - Remoção do rótulo indevido "Hóspede Verificado", mantendo "Avaliação no Google".

---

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
