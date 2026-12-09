import type { D1Database } from '../_lib/types';
import {
  renderCategoryPage,
  renderGonePage,
  renderItemPage,
  type SsrCategoria,
  type SsrItem,
} from '../_lib/guiaHtml';

interface PagesEnv {
  DB: D1Database;
  ASSETS: { fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> };
}

interface PagesContext {
  request: Request;
  env: PagesEnv;
  params: Record<string, string | string[]>;
}

interface ItemStatusRow extends SsrItem {
  status: 'rascunho' | 'publicado' | 'arquivado';
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function getBelemIsoNow(date: Date = new Date()): string {
  const belemMs = date.getTime() - 3 * 60 * 60 * 1000;
  const d = new Date(belemMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}-03:00`;
}

async function notFoundResponse(context: PagesContext): Promise<Response> {
  try {
    const assetRes = await context.env.ASSETS.fetch(new URL('/404.html', context.request.url));
    const html = await assetRes.text();
    return new Response(html, {
      status: 404,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return new Response('Página não encontrada', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex',
      },
    });
  }
}

export const onRequestGet = async (context: PagesContext): Promise<Response> => {
  const rawSlug = typeof context.params.slug === 'string' ? context.params.slug : '';
  if (!rawSlug || rawSlug.length > 80 || !SLUG_REGEX.test(rawSlug)) {
    return notFoundResponse(context);
  }

  try {
    const nowIso = getBelemIsoNow();

    // 1. Verificar se o slug corresponde a uma categoria
    const categoria = await context.env.DB.prepare(
      'SELECT id, nome, slug, ordem FROM categorias WHERE slug = ?'
    )
      .bind(rawSlug)
      .first<SsrCategoria>();

    if (categoria) {
      const [{ results: itens }, { results: todasCategorias }] = await Promise.all([
        context.env.DB.prepare(
          `SELECT
            i.id, i.tipo, i.titulo, i.slug, i.descricao, i.texto_longo,
            c.nome AS categoria_nome, c.slug AS categoria_slug,
            s.nome AS subcategoria_nome,
            i.local_nome, i.endereco, i.maps_url, i.lat, i.lng,
            i.inicio, i.fim, i.preco, i.link_externo, i.foto_key, i.evento_anual, i.atualizado_em
          FROM itens i
          INNER JOIN categorias c ON c.id = i.categoria_id
          LEFT JOIN subcategorias s ON s.id = i.subcategoria_id
          WHERE i.status = 'publicado'
            AND i.slug IS NOT NULL
            AND c.id = ?
            AND (i.tipo = 'lugar' OR i.evento_anual = 1 OR COALESCE(NULLIF(i.fim, ''), i.inicio) >= ?)
          ORDER BY
            CASE WHEN i.tipo = 'lugar' THEN 1 ELSE 0 END ASC,
            CASE WHEN i.tipo = 'lugar' THEN NULL ELSE i.inicio END ASC,
            i.titulo ASC
          LIMIT 200`
        )
          .bind(categoria.id, nowIso)
          .all<SsrItem>(),
        context.env.DB.prepare('SELECT id, nome, slug, ordem FROM categorias ORDER BY ordem ASC, id ASC')
          .all<SsrCategoria>(),
      ]);

      const activeItens = itens ?? [];
      const html = renderCategoryPage(categoria, activeItens, todasCategorias ?? [], nowIso);
      const headers: Record<string, string> = {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      };
      if (activeItens.length === 0) {
        headers['X-Robots-Tag'] = 'noindex, follow';
      }
      return new Response(html, {
        status: 200,
        headers,
      });
    }

    // 2. Caso contrário, procurar item pelo slug
    const item = await context.env.DB.prepare(
      `SELECT
        i.id, i.tipo, i.titulo, i.slug, i.descricao, i.texto_longo,
        c.nome AS categoria_nome, c.slug AS categoria_slug,
        s.nome AS subcategoria_nome,
        i.local_nome, i.endereco, i.maps_url, i.lat, i.lng,
        i.inicio, i.fim, i.preco, i.link_externo, i.foto_key,
        i.status, i.evento_anual, i.atualizado_em
      FROM itens i
      INNER JOIN categorias c ON c.id = i.categoria_id
      LEFT JOIN subcategorias s ON s.id = i.subcategoria_id
      WHERE i.slug = ?`
    )
      .bind(rawSlug)
      .first<ItemStatusRow>();

    if (!item || item.status === 'rascunho') {
      return notFoundResponse(context);
    }

    if (item.status === 'arquivado') {
      const html = renderGonePage(item.titulo, item.categoria_nome, item.categoria_slug);
      return new Response(html, {
        status: 410,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex',
          'Cache-Control': 'public, max-age=60',
        },
      });
    }

    const endRef = item.fim && item.fim.trim() ? item.fim : item.inicio;
    const isExpired = item.tipo !== 'lugar' && Boolean(endRef && endRef < nowIso);
    const isAnnual = Boolean(item.evento_anual);

    const html = renderItemPage(item, isExpired);
    const headers: Record<string, string> = {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
    };
    if (isExpired && !isAnnual) {
      headers['X-Robots-Tag'] = 'noindex, follow';
    }

    return new Response(html, { status: 200, headers });
  } catch {
    return notFoundResponse(context);
  }
};
