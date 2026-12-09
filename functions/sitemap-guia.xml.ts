import type { D1Database } from './_lib/types';

interface Env {
  DB: D1Database;
}

interface CatRow {
  slug: string;
}

interface ItemRow {
  slug: string;
  atualizado_em: string | null;
}

const SITE_ORIGIN = 'https://basehostel.com.br';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getBelemIsoNow(date: Date = new Date()): string {
  const belemMs = date.getTime() - 3 * 60 * 60 * 1000;
  const d = new Date(belemMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}-03:00`;
}

function formatLastmod(value: string | null): string | null {
  if (!value) return null;
  const normalized = value.includes('T') ? value : `${value.replace(' ', 'T')}Z`;
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

export const onRequestGet = async (context: { env: Env }): Promise<Response> => {
  try {
    const nowIso = getBelemIsoNow();

    const [{ results: categorias }, { results: itens }] = await Promise.all([
      context.env.DB.prepare(
        `SELECT c.slug
         FROM categorias c
         WHERE EXISTS (
           SELECT 1
           FROM itens i
           WHERE i.categoria_id = c.id
             AND i.status = 'publicado'
             AND i.slug IS NOT NULL
             AND TRIM(i.slug) != ''
             AND (i.tipo = 'lugar' OR i.evento_anual = 1 OR COALESCE(NULLIF(i.fim, ''), i.inicio) >= ?)
         )
         ORDER BY c.ordem ASC, c.id ASC`
      )
        .bind(nowIso)
        .all<CatRow>(),
      context.env.DB.prepare(
        `SELECT slug, atualizado_em
         FROM itens
         WHERE status = 'publicado'
           AND slug IS NOT NULL
           AND TRIM(slug) != ''
           AND (tipo = 'lugar' OR evento_anual = 1 OR COALESCE(NULLIF(fim, ''), inicio) >= ?)
         ORDER BY atualizado_em DESC, id DESC
         LIMIT 500`
      )
        .bind(nowIso)
        .all<ItemRow>(),
    ]);

    const urls: string[] = [];

    for (const cat of categorias ?? []) {
      if (!cat.slug) continue;
      urls.push(`  <url>\n    <loc>${escapeXml(`${SITE_ORIGIN}/o-que-fazer/${cat.slug}`)}</loc>\n  </url>`);
    }

    for (const item of itens ?? []) {
      if (!item.slug) continue;
      const lastmod = formatLastmod(item.atualizado_em);
      const lastmodTag = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : '';
      urls.push(
        `  <url>\n    <loc>${escapeXml(`${SITE_ORIGIN}/o-que-fazer/${item.slug}`)}</loc>${lastmodTag}\n  </url>`
      );
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

    return new Response(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    });
  } catch {
    return new Response('Erro ao gerar sitemap do guia.', {
      status: 500,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }
};
