const SITE_ORIGIN = 'https://basehostel.com.br';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og/base-hostel-og.jpg`;
const WHATSAPP_NUMBER = '5591985507873';

export interface SsrCategoria {
  id: number;
  nome: string;
  slug: string;
  ordem: number;
}

export interface SsrItem {
  id: number;
  tipo: 'lugar' | 'evento' | 'passeio';
  titulo: string;
  slug: string;
  descricao: string | null;
  texto_longo: string | null;
  categoria_nome: string;
  categoria_slug: string;
  subcategoria_nome: string | null;
  local_nome: string | null;
  endereco: string | null;
  maps_url: string | null;
  lat: number | null;
  lng: number | null;
  inicio: string | null;
  fim: string | null;
  preco: string | null;
  link_externo: string | null;
  foto_key: string | null;
  evento_anual: number;
  atualizado_em: string;
}

export function escapeHtml(value: string | null | undefined): string {
  if (!value) return '';
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function truncateText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

export function renderParagraphs(text: string | null | undefined): string {
  if (!text) return '';
  const blocks = text
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (blocks.length === 0) return '';
  return blocks.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n');
}

export function formatDataPtBr(isoString: string | null): string | null {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;

  const weekday = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    timeZone: 'America/Belem',
  })
    .format(date)
    .replace(/\.$/, '');

  const dayMonth = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'America/Belem',
  }).format(date);

  const timeParts = new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'America/Belem',
  }).formatToParts(date);

  const hour = timeParts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = timeParts.find((p) => p.type === 'minute')?.value ?? '00';
  const timeFormatted = minute === '00' ? `${hour}h` : `${hour}h${minute}`;

  return `${weekday}, ${dayMonth} · ${timeFormatted}`;
}

function getMapsHref(item: SsrItem): string | null {
  if (item.maps_url) return item.maps_url;
  const query = item.local_nome && item.endereco
    ? `${item.local_nome}, ${item.endereco}`
    : item.endereco || item.local_nome;
  if (query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }
  return null;
}

const SHARED_STYLES = `
  @font-face {
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 400;
    font-display: swap;
    src: url('/fonts/poppins-latin-400-normal.woff2') format('woff2');
  }
  @font-face {
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 600;
    font-display: swap;
    src: url('/fonts/poppins-latin-600-normal.woff2') format('woff2');
  }
  @font-face {
    font-family: 'Poppins';
    font-style: normal;
    font-weight: 700;
    font-display: swap;
    src: url('/fonts/poppins-latin-700-normal.woff2') format('woff2');
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background-color: #E8FFF0;
    color: #2B2B2B;
    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; }
  .site-header {
    background: #FFFFFF;
    border-bottom: 1px solid rgba(43, 43, 43, 0.1);
  }
  .header-inner {
    max-width: 64rem;
    margin: 0 auto;
    padding: 1rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
  }
  .brand img {
    height: 36px;
    width: auto;
    display: block;
  }
  .header-nav {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.875rem;
  }
  .header-nav a {
    text-decoration: none;
    padding: 0.45rem 0.9rem;
    border-radius: 9999px;
    font-weight: 500;
  }
  .header-nav a.nav-cta {
    background: #2B2B2B;
    color: #FFFFFF;
    font-weight: 600;
  }
  .header-nav a.nav-cta:hover { color: #F6FF72; }
  .container {
    max-width: 64rem;
    margin: 0 auto;
    padding: 2rem 1.25rem 4rem;
  }
  .breadcrumb {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.82rem;
    color: #555555;
    margin-bottom: 1.25rem;
  }
  .breadcrumb a { text-decoration: underline; text-underline-offset: 3px; }
  .card-surface {
    background: #FFFFFF;
    border: 1px solid rgba(43, 43, 43, 0.1);
    border-radius: 1.5rem;
    overflow: hidden;
    box-shadow: 0 10px 28px -12px rgba(43, 43, 43, 0.1);
  }
  .hero-media {
    width: 100%;
    aspect-ratio: 16 / 10;
    background: #C4FFD6;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hero-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .hero-media-compact {
    width: 100%;
    height: 112px;
    max-height: 120px;
    background: #C4FFD6;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0 1.25rem;
    color: #2B2B2B;
    font-weight: 700;
    font-size: 1.05rem;
    letter-spacing: -0.01em;
  }
  @media (min-width: 640px) {
    .hero-media-compact {
      height: 148px;
      max-height: 160px;
      font-size: 1.2rem;
    }
  }
  .hero-media-compact svg {
    width: 24px;
    height: 24px;
    flex-shrink: 0;
  }
  .badge-annual {
    display: inline-block;
    background: #F6FF72;
    color: #2B2B2B;
    border: 1px solid rgba(43, 43, 43, 0.18);
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.2rem 0.65rem;
    border-radius: 9999px;
    margin-bottom: 0.35rem;
    width: fit-content;
  }
  .article-body {
    padding: 1.75rem 1.5rem 2rem;
  }
  @media (min-width: 640px) {
    .article-body { padding: 2.25rem 2.5rem 2.5rem; }
  }
  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }
  .badge-dark {
    display: inline-block;
    background: #2B2B2B;
    color: #FFFFFF;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.3rem 0.75rem;
    border-radius: 9999px;
    text-decoration: none;
  }
  .badge-light {
    display: inline-block;
    background: #E8FFF0;
    color: #2B2B2B;
    border: 1px solid rgba(43, 43, 43, 0.12);
    font-size: 0.75rem;
    font-weight: 600;
    padding: 0.3rem 0.75rem;
    border-radius: 9999px;
  }
  h1 {
    font-size: clamp(1.6rem, 3vw, 2.35rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.02em;
    margin-bottom: 1rem;
  }
  .lead {
    font-size: 1.05rem;
    color: #444444;
    margin-bottom: 1.5rem;
  }
  .meta-list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.75rem;
    padding: 1rem 1.25rem;
    background: #F7FFF9;
    border: 1px solid rgba(43, 43, 43, 0.08);
    border-radius: 1rem;
    margin-bottom: 1.5rem;
    font-size: 0.92rem;
  }
  @media (min-width: 640px) {
    .meta-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  .meta-item strong {
    display: block;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #555555;
    margin-bottom: 0.15rem;
  }
  .prose {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    font-size: 0.98rem;
    color: #2B2B2B;
    margin-bottom: 1.75rem;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1.25rem;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0.65rem 1.35rem;
    border-radius: 9999px;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
    border: 1px solid transparent;
  }
  .btn-primary {
    background: #2B2B2B;
    color: #FFFFFF;
  }
  .btn-primary:hover { color: #F6FF72; }
  .btn-secondary {
    background: #FFFFFF;
    color: #2B2B2B;
    border-color: rgba(43, 43, 43, 0.2);
  }
  .btn-accent {
    background: #F6FF72;
    color: #2B2B2B;
    border-color: #2B2B2B;
  }
  .expired-banner {
    background: #FFF9DB;
    border: 1px solid rgba(43, 43, 43, 0.2);
    border-radius: 1rem;
    padding: 1rem 1.25rem;
    margin-bottom: 1.5rem;
    font-size: 0.92rem;
  }
  .expired-banner strong { display: block; margin-bottom: 0.25rem; }
  .expired-banner a { font-weight: 600; text-decoration: underline; }
  .cta-hostel {
    margin-top: 2rem;
    background: #2B2B2B;
    color: #FFFFFF;
    border-radius: 1.5rem;
    padding: 1.75rem 1.5rem;
  }
  @media (min-width: 640px) {
    .cta-hostel { padding: 2.25rem 2.5rem; }
  }
  .cta-hostel .eyebrow {
    display: inline-block;
    background: #F6FF72;
    color: #2B2B2B;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    margin-bottom: 0.85rem;
  }
  .cta-hostel h2 {
    font-size: 1.45rem;
    font-weight: 700;
    line-height: 1.25;
    margin-bottom: 0.5rem;
  }
  .cta-hostel p {
    color: rgba(255, 255, 255, 0.85);
    font-size: 0.95rem;
    max-width: 42rem;
    margin-bottom: 1.25rem;
  }
  .cta-hostel .btn-cta-main {
    background: #F6FF72;
    color: #2B2B2B;
  }
  .cta-hostel .btn-cta-wa {
    background: #C4FFD6;
    color: #2B2B2B;
  }
  .cat-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.75rem;
  }
  .cat-pill {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    padding: 0.4rem 1rem;
    border-radius: 9999px;
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
    background: #FFFFFF;
    border: 1px solid rgba(43, 43, 43, 0.14);
  }
  .cat-pill.active {
    background: #2B2B2B;
    color: #F6FF72;
    border-color: #2B2B2B;
  }
  .grid-cards {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  @media (min-width: 640px) {
    .grid-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (min-width: 1024px) {
    .grid-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  .guia-card {
    background: #FFFFFF;
    border: 1px solid rgba(43, 43, 43, 0.1);
    border-radius: 1.25rem;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    text-decoration: none;
  }
  .guia-card:hover { border-color: rgba(43, 43, 43, 0.35); }
  .guia-card-body {
    padding: 1.15rem 1.2rem 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
  }
  .guia-card h2 {
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.3;
  }
  .guia-card p {
    font-size: 0.88rem;
    color: #555555;
  }
  .guia-card .meta-small {
    margin-top: auto;
    padding-top: 0.5rem;
    font-size: 0.8rem;
    font-weight: 600;
    color: #2B2B2B;
  }
  .empty-box {
    background: #FFFFFF;
    border: 1px solid rgba(43, 43, 43, 0.1);
    border-radius: 1.25rem;
    padding: 2rem 1.5rem;
    text-align: center;
  }
  .site-footer {
    border-top: 1px solid rgba(43, 43, 43, 0.1);
    padding: 1.5rem 1.25rem;
    text-align: center;
    font-size: 0.82rem;
    color: #555555;
  }
  .site-footer a { text-decoration: underline; margin: 0 0.5rem; }
`;

function renderHostelCtaBlock(): string {
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Olá! Vi o guia O que fazer em Belém no site e gostaria de saber sobre hospedagem no Base Hostel.'
  )}`;
  return `
    <section class="cta-hostel" aria-labelledby="cta-hostel-title">
      <span class="eyebrow">Base Hostel Belém</span>
      <h2 id="cta-hostel-title">Fique perto: reserve no Base Hostel</h2>
      <p>
        Hospede-se em um casarão restaurado em Batista Campos, no coração cultural de Belém, com Wi-Fi gratuito, cozinha compartilhada, lavanderia e quartos climatizados.
      </p>
      <div class="actions">
        <a class="btn btn-cta-main" href="/">Conhecer o Base Hostel</a>
        <a class="btn btn-cta-wa" href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
        <a class="btn btn-secondary" href="/o-que-fazer" style="background: transparent; color: #FFFFFF; border-color: rgba(255,255,255,0.35);">Ver todo o guia</a>
      </div>
    </section>
  `;
}

function renderLayout(opts: {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  ogImage: string;
  robots?: string;
  jsonLdScripts?: string[];
  body: string;
}): string {
  const robotsMeta = opts.robots
    ? `\n    <meta name="robots" content="${escapeHtml(opts.robots)}" />`
    : '';
  const ldBlocks = (opts.jsonLdScripts ?? [])
    .map((json) => `\n    <script type="application/ld+json">${json}</script>`)
    .join('');

  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(opts.title)}</title>
    <meta name="description" content="${escapeHtml(opts.description)}" />${robotsMeta}
    <link rel="canonical" href="${escapeHtml(opts.canonical)}" />
    <meta property="og:title" content="${escapeHtml(opts.title)}" />
    <meta property="og:description" content="${escapeHtml(opts.description)}" />
    <meta property="og:url" content="${escapeHtml(opts.canonical)}" />
    <meta property="og:type" content="${opts.ogType}" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:site_name" content="Base Hostel" />
    <meta property="og:image" content="${escapeHtml(opts.ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(opts.title)}" />
    <meta name="twitter:description" content="${escapeHtml(opts.description)}" />
    <meta name="twitter:image" content="${escapeHtml(opts.ogImage)}" />
    <meta name="theme-color" content="#2B2B2B" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />${ldBlocks}
    <style>${SHARED_STYLES}</style>
    <script defer src="/js/tracking-config.js"></script>
    <script defer src="/js/consent.js"></script>
  </head>
  <body>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="/" aria-label="Base Hostel Belém">
          <img src="/logo-grafite.svg" alt="Base Hostel Belém" width="140" height="36" />
        </a>
        <nav class="header-nav" aria-label="Navegação principal">
          <a href="/o-que-fazer">O que fazer</a>
          <a class="nav-cta" href="/">Reservar</a>
        </nav>
      </div>
    </header>
    <main class="container">
      ${opts.body}
    </main>
    <footer class="site-footer">
      <p>Base Hostel Belém · Rua Gama Abreu, 138, Batista Campos, Belém - PA</p>
      <p style="margin-top: 0.4rem;">
        <a href="/">Início</a>
        <a href="/o-que-fazer">O que fazer em Belém</a>
        <a href="/privacidade">Privacidade</a>
        <button type="button" onclick="window.bhOpenConsent&&window.bhOpenConsent()" style="background:none;border:none;color:inherit;font:inherit;cursor:pointer;padding:0;text-decoration:underline;">Preferências de cookies</button>
        <a href="/termos">Termos</a>
      </p>
    </footer>
  </body>
</html>`;
}

function buildItemJsonLd(item: SsrItem, canonical: string, ogImage: string): string {
  const isEvent = (item.tipo === 'evento' || item.tipo === 'passeio') && Boolean(item.inicio);
  const description = item.descricao || (item.texto_longo ? truncateText(item.texto_longo, 300) : null);

  if (isEvent) {
    const ld: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: item.titulo,
      startDate: item.inicio,
      url: canonical,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    };
    if (item.fim) ld.endDate = item.fim;
    if (description) ld.description = description;
    if (item.foto_key) ld.image = [ogImage];
    if (item.local_nome || item.endereco) {
      const location: Record<string, unknown> = {
        '@type': 'Place',
        name: item.local_nome || item.endereco,
      };
      if (item.endereco) {
        location.address = {
          '@type': 'PostalAddress',
          streetAddress: item.endereco,
          addressLocality: 'Belém',
          addressRegion: 'PA',
          addressCountry: 'BR',
        };
      }
      ld.location = location;
    }
    if (item.link_externo) ld.sameAs = item.link_externo;
    return safeJsonLd(ld);
  }

  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: item.titulo,
    url: canonical,
  };
  if (description) ld.description = description;
  if (item.foto_key) ld.image = [ogImage];
  if (item.endereco) {
    ld.address = {
      '@type': 'PostalAddress',
      streetAddress: item.endereco,
      addressLocality: 'Belém',
      addressRegion: 'PA',
      addressCountry: 'BR',
    };
  }
  if (item.lat !== null && item.lng !== null) {
    ld.geo = {
      '@type': 'GeoCoordinates',
      latitude: item.lat,
      longitude: item.lng,
    };
  }
  if (item.link_externo) ld.sameAs = item.link_externo;
  return safeJsonLd(ld);
}

export function renderItemPage(item: SsrItem, isExpired: boolean): string {
  const canonical = `${SITE_ORIGIN}/o-que-fazer/${item.slug}`;
  const ogImage = item.foto_key ? `${SITE_ORIGIN}/api/foto/${item.foto_key}` : DEFAULT_OG_IMAGE;
  const title = `${item.titulo} em Belém | Base Hostel`;
  const description = item.descricao
    ? truncateText(item.descricao, 155)
    : item.texto_longo
      ? truncateText(item.texto_longo, 155)
      : `${item.titulo} em Belém — dica de ${item.categoria_nome} selecionada pelo Base Hostel.`;

  const dataInicio = formatDataPtBr(item.inicio);
  const dataFim = formatDataPtBr(item.fim);
  const mapsHref = getMapsHref(item);
  const isAnnual = Boolean(item.evento_anual);
  const isAnnualPast = isAnnual && isExpired;

  const breadcrumbLd = safeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'O que fazer em Belém', item: `${SITE_ORIGIN}/o-que-fazer` },
      {
        '@type': 'ListItem',
        position: 3,
        name: item.categoria_nome,
        item: `${SITE_ORIGIN}/o-que-fazer/${item.categoria_slug}`,
      },
      { '@type': 'ListItem', position: 4, name: item.titulo, item: canonical },
    ],
  });

  // Evento anual com data passada: NÃO emitir JSON-LD Event (manter só BreadcrumbList)
  const jsonLdScripts = isAnnualPast
    ? [breadcrumbLd]
    : [breadcrumbLd, buildItemJsonLd(item, canonical, ogImage)];

  const metaItems: string[] = [];
  if (dataInicio) {
    const periodoTexto = dataFim ? `${dataInicio} até ${dataFim}` : dataInicio;
    metaItems.push(`<div class="meta-item"><strong>Quando</strong><span>${escapeHtml(periodoTexto)}</span></div>`);
  }
  if (item.local_nome) {
    metaItems.push(`<div class="meta-item"><strong>Local</strong><span>${escapeHtml(item.local_nome)}</span></div>`);
  }
  if (item.endereco) {
    metaItems.push(`<div class="meta-item"><strong>Endereço</strong><span>${escapeHtml(item.endereco)}</span></div>`);
  }
  if (item.preco) {
    metaItems.push(`<div class="meta-item"><strong>Entrada / Preço</strong><span>${escapeHtml(item.preco)}</span></div>`);
  }

  const actions: string[] = [];
  if (item.tipo === 'passeio' && !isExpired) {
    const waMsg = `Olá! Quero participar do passeio: ${item.titulo}${dataInicio ? ` (${dataInicio})` : ''}`;
    actions.push(
      `<a class="btn btn-accent" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener noreferrer">Quero participar pelo WhatsApp</a>`
    );
  }
  if (mapsHref) {
    actions.push(
      `<a class="btn btn-primary" href="${escapeHtml(mapsHref)}" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a>`
    );
  }
  if (item.link_externo) {
    actions.push(
      `<a class="btn btn-secondary" href="${escapeHtml(item.link_externo)}" target="_blank" rel="noopener noreferrer">Site / mais informações</a>`
    );
  }

  const expiredHtml = isAnnualPast
    ? `
      <div class="expired-banner" role="status">
        <strong>Próxima edição: em breve. Acompanhe por aqui.</strong>
        Veja também outras dicas em <a href="/o-que-fazer/${escapeHtml(item.categoria_slug)}">${escapeHtml(item.categoria_nome)}</a> ou <a href="/o-que-fazer">tudo o que fazer em Belém</a>.
      </div>
    `
    : isExpired
      ? `
        <div class="expired-banner" role="status">
          <strong>Este evento já aconteceu</strong>
          Confira a agenda atualizada em <a href="/o-que-fazer/${escapeHtml(item.categoria_slug)}">${escapeHtml(item.categoria_nome)}</a> ou veja <a href="/o-que-fazer">tudo o que fazer em Belém</a>.
        </div>
      `
      : '';

  const categoryIconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;

  const mediaBlock = item.foto_key
    ? `<div class="hero-media"><img src="/api/foto/${escapeHtml(item.foto_key)}" alt="${escapeHtml(item.titulo)}" width="1600" height="1000" /></div>`
    : `<div class="hero-media-compact" aria-hidden="true">${categoryIconSvg}<span>${escapeHtml(item.categoria_nome)}</span></div>`;

  const body = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Início</a>
      <span aria-hidden="true">/</span>
      <a href="/o-que-fazer">O que fazer</a>
      <span aria-hidden="true">/</span>
      <a href="/o-que-fazer/${escapeHtml(item.categoria_slug)}">${escapeHtml(item.categoria_nome)}</a>
      <span aria-hidden="true">/</span>
      <span>${escapeHtml(item.titulo)}</span>
    </nav>

    ${expiredHtml}

    <article class="card-surface">
      ${mediaBlock}
      <div class="article-body">
        <div class="badges">
          <a class="badge-dark" href="/o-que-fazer/${escapeHtml(item.categoria_slug)}">${escapeHtml(item.categoria_nome)}</a>
          ${item.subcategoria_nome ? `<span class="badge-light">${escapeHtml(item.subcategoria_nome)}</span>` : ''}
        </div>
        <h1>${escapeHtml(item.titulo)}</h1>
        ${item.descricao ? `<p class="lead">${escapeHtml(item.descricao)}</p>` : ''}
        ${metaItems.length > 0 ? `<div class="meta-list">${metaItems.join('')}</div>` : ''}
        ${item.texto_longo ? `<div class="prose">${renderParagraphs(item.texto_longo)}</div>` : ''}
        ${actions.length > 0 ? `<div class="actions">${actions.join('')}</div>` : ''}
      </div>
    </article>

    ${renderHostelCtaBlock()}
  `;

  return renderLayout({
    title,
    description,
    canonical,
    ogType: 'article',
    ogImage,
    robots: isExpired && !isAnnual ? 'noindex, follow' : undefined,
    jsonLdScripts,
    body,
  });
}

export function renderCategoryPage(
  categoria: SsrCategoria,
  itens: SsrItem[],
  todasCategorias: SsrCategoria[],
  nowIso: string
): string {
  const canonical = `${SITE_ORIGIN}/o-que-fazer/${categoria.slug}`;
  const title = `${categoria.nome} em Belém: o que fazer | Base Hostel`;
  const description = `Dicas de ${categoria.nome.toLowerCase()} em Belém selecionadas pela equipe do Base Hostel: lugares, eventos e passeios para aproveitar a cidade.`;

  const breadcrumbLd = safeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: 'O que fazer em Belém', item: `${SITE_ORIGIN}/o-que-fazer` },
      { '@type': 'ListItem', position: 3, name: categoria.nome, item: canonical },
    ],
  });

  const itemListLd = safeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${categoria.nome} em Belém`,
    itemListElement: itens.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.titulo,
      url: `${SITE_ORIGIN}/o-que-fazer/${it.slug}`,
    })),
  });

  const pillsHtml = todasCategorias
    .map((c) => {
      const isActive = c.slug === categoria.slug;
      return `<a class="cat-pill${isActive ? ' active' : ''}" href="/o-que-fazer/${escapeHtml(c.slug)}"${isActive ? ' aria-current="page"' : ''}>${escapeHtml(c.nome)}</a>`;
    })
    .join('');

  const categoryIconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;

  const cardsHtml =
    itens.length > 0
      ? `<div class="grid-cards">${itens
          .map((it) => {
            const dataFmt = formatDataPtBr(it.inicio);
            const endRef = it.fim && it.fim.trim() ? it.fim : it.inicio;
            const isAnnualPast = Boolean(it.evento_anual) && it.tipo !== 'lugar' && Boolean(endRef && endRef < nowIso);
            const media = it.foto_key
              ? `<div class="hero-media"><img src="/api/foto/${escapeHtml(it.foto_key)}" alt="${escapeHtml(it.titulo)}" width="1600" height="1000" loading="lazy" /></div>`
              : `<div class="hero-media-compact" aria-hidden="true">${categoryIconSvg}<span>${escapeHtml(categoria.nome)}</span></div>`;
            const metaLine = isAnnualPast ? '' : (dataFmt || it.local_nome || it.endereco || '');
            return `
              <a class="guia-card" href="/o-que-fazer/${escapeHtml(it.slug)}">
                ${media}
                <div class="guia-card-body">
                  ${isAnnualPast ? '<span class="badge-annual">Próxima edição em breve</span>' : ''}
                  <h2>${escapeHtml(it.titulo)}</h2>
                  ${it.descricao ? `<p>${escapeHtml(truncateText(it.descricao, 130))}</p>` : ''}
                  ${metaLine ? `<div class="meta-small">${escapeHtml(metaLine)}</div>` : ''}
                </div>
              </a>
            `;
          })
          .join('')}</div>`
      : `
        <div class="empty-box">
          <p style="margin-bottom: 1rem;">Em breve novas dicas de <strong>${escapeHtml(categoria.nome)}</strong>.</p>
          <a class="btn btn-primary" href="/o-que-fazer">Ver todas as dicas de Belém</a>
        </div>
      `;

  const body = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Início</a>
      <span aria-hidden="true">/</span>
      <a href="/o-que-fazer">O que fazer</a>
      <span aria-hidden="true">/</span>
      <span>${escapeHtml(categoria.nome)}</span>
    </nav>

    <h1>${escapeHtml(categoria.nome)} em Belém</h1>
    <p class="lead">${escapeHtml(description)}</p>

    <nav class="cat-pills" aria-label="Categorias do guia">
      <a class="cat-pill" href="/o-que-fazer">Todas</a>
      ${pillsHtml}
    </nav>

    ${cardsHtml}

    ${renderHostelCtaBlock()}
  `;

  return renderLayout({
    title,
    description,
    canonical,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: itens.length === 0 ? 'noindex, follow' : undefined,
    jsonLdScripts: [breadcrumbLd, itemListLd],
    body,
  });
}

export function renderGonePage(titulo: string, categoriaNome: string, categoriaSlug: string): string {
  const canonical = `${SITE_ORIGIN}/o-que-fazer/${categoriaSlug}`;
  const body = `
    <div class="card-surface">
      <div class="article-body" style="text-align: center;">
        <div class="badges" style="justify-content: center;">
          <span class="badge-dark">Conteúdo arquivado (410)</span>
        </div>
        <h1>${escapeHtml(titulo)}</h1>
        <p class="lead">Este item não está mais disponível no guia do Base Hostel.</p>
        <div class="actions" style="justify-content: center;">
          <a class="btn btn-primary" href="/o-que-fazer/${escapeHtml(categoriaSlug)}">Ver ${escapeHtml(categoriaNome)}</a>
          <a class="btn btn-secondary" href="/o-que-fazer">Ver todo o guia</a>
        </div>
      </div>
    </div>
    ${renderHostelCtaBlock()}
  `;

  return renderLayout({
    title: 'Conteúdo não disponível | Base Hostel Belém',
    description: 'Este item foi arquivado e não está mais disponível no guia O que fazer em Belém.',
    canonical,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'noindex',
    body,
  });
}
