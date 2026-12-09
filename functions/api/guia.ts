interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB: D1Database;
}

interface GuiaRow {
  id: number;
  tipo: 'lugar' | 'evento' | 'passeio';
  titulo: string;
  slug: string | null;
  descricao: string | null;
  categoria_nome: string;
  categoria_slug: string;
  subcategoria_nome: string | null;
  endereco: string | null;
  maps_url: string | null;
  inicio: string | null;
  fim: string | null;
  preco: string | null;
  link_externo: string | null;
  foto_key: string | null;
  evento_anual: number;
}

const VALID_TIPOS = new Set(['lugar', 'evento', 'passeio']);
const VALID_PERIODOS = new Set(['hoje', 'semana', 'fimdesemana']);
const VALID_CATEGORIAS = new Set([
  'cultura',
  'gastronomia',
  'noite',
  'lazer',
  'academico',
  'passeios',
  'temporada',
]);

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function getBelemNowParts(date: Date = new Date()): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  weekday: number; // 0 = Sunday .. 6 = Saturday
  isoNow: string;
} {
  // America/Belem is UTC-03:00 year-round (no DST)
  const belemMs = date.getTime() - 3 * 60 * 60 * 1000;
  const d = new Date(belemMs);
  const year = d.getUTCFullYear();
  const month = d.getUTCMonth() + 1;
  const day = d.getUTCDate();
  const hour = d.getUTCHours();
  const minute = d.getUTCMinutes();
  const second = d.getUTCSeconds();
  const weekday = d.getUTCDay();

  const isoNow = `${year}-${pad2(month)}-${pad2(day)}T${pad2(hour)}:${pad2(minute)}:${pad2(second)}-03:00`;
  return { year, month, day, hour, minute, second, weekday, isoNow };
}

function addDaysIso(
  year: number,
  month: number,
  day: number,
  deltaDays: number,
  timeStr: string
): string {
  const d = new Date(Date.UTC(year, month - 1, day + deltaDays));
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + 1;
  const dd = d.getUTCDate();
  return `${y}-${pad2(m)}-${pad2(dd)}T${timeStr}-03:00`;
}

function getPeriodoRange(periodo: string, now: ReturnType<typeof getBelemNowParts>): {
  start: string;
  end: string;
} {
  const { year, month, day, weekday } = now;

  if (periodo === 'hoje') {
    return {
      start: addDaysIso(year, month, day, 0, '00:00:00'),
      end: addDaysIso(year, month, day, 0, '23:59:59'),
    };
  }

  if (periodo === 'semana') {
    return {
      start: addDaysIso(year, month, day, 0, '00:00:00'),
      end: addDaysIso(year, month, day, 6, '23:59:59'),
    };
  }

  // fimdesemana: Saturday 00:00:00 to Sunday 23:59:59
  let daysToSaturday: number;
  if (weekday === 0) {
    daysToSaturday = -1; // Sunday -> yesterday was Saturday
  } else if (weekday === 6) {
    daysToSaturday = 0; // Saturday -> today
  } else {
    daysToSaturday = 6 - weekday; // Mon..Fri -> upcoming Saturday
  }

  return {
    start: addDaysIso(year, month, day, daysToSaturday, '00:00:00'),
    end: addDaysIso(year, month, day, daysToSaturday + 1, '23:59:59'),
  };
}

export const onRequestGet = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  try {
    const url = new URL(context.request.url);
    const rawTipo = url.searchParams.get('tipo')?.trim().toLowerCase() ?? '';
    const rawCategoria = url.searchParams.get('categoria')?.trim().toLowerCase() ?? '';
    const rawPeriodo = url.searchParams.get('periodo')?.trim().toLowerCase() ?? '';

    const tipo = VALID_TIPOS.has(rawTipo) ? rawTipo : null;
    const categoria = VALID_CATEGORIAS.has(rawCategoria) ? rawCategoria : null;
    const periodo = VALID_PERIODOS.has(rawPeriodo) ? rawPeriodo : null;

    const now = getBelemNowParts();
    const conditions: string[] = [
      `i.status = 'publicado'`,
      `(i.tipo = 'lugar' OR COALESCE(NULLIF(i.fim, ''), i.inicio) >= ?)`,
    ];
    const params: unknown[] = [now.isoNow];

    if (tipo) {
      conditions.push(`i.tipo = ?`);
      params.push(tipo);
    }

    if (categoria) {
      conditions.push(`c.slug = ?`);
      params.push(categoria);
    }

    if (periodo) {
      const range = getPeriodoRange(periodo, now);
      conditions.push(`i.tipo IN ('evento', 'passeio')`);
      conditions.push(`i.inicio <= ?`);
      conditions.push(`COALESCE(NULLIF(i.fim, ''), i.inicio) >= ?`);
      params.push(range.end, range.start);
    }

    const sql = `
      SELECT
        i.id,
        i.tipo,
        i.titulo,
        i.slug,
        i.descricao,
        c.nome AS categoria_nome,
        c.slug AS categoria_slug,
        s.nome AS subcategoria_nome,
        i.endereco,
        i.maps_url,
        i.inicio,
        i.fim,
        i.preco,
        i.link_externo,
        i.foto_key,
        i.evento_anual
      FROM itens i
      INNER JOIN categorias c ON c.id = i.categoria_id
      LEFT JOIN subcategorias s ON s.id = i.subcategoria_id
      WHERE ${conditions.join(' AND ')}
      ORDER BY
        CASE WHEN i.tipo = 'lugar' THEN 1 ELSE 0 END ASC,
        CASE WHEN i.tipo = 'lugar' THEN NULL ELSE i.inicio END ASC,
        i.titulo ASC
      LIMIT 200
    `;

    const { results } = await context.env.DB.prepare(sql)
      .bind(...params)
      .all<GuiaRow>();

    const items = (results ?? []).map((row) => ({
      id: row.id,
      tipo: row.tipo,
      titulo: row.titulo,
      slug: row.slug ?? null,
      descricao: row.descricao ?? null,
      categoria: {
        nome: row.categoria_nome,
        slug: row.categoria_slug,
      },
      subcategoria: row.subcategoria_nome ?? null,
      endereco: row.endereco ?? null,
      maps_url: row.maps_url ?? null,
      inicio: row.inicio ?? null,
      fim: row.fim ?? null,
      preco: row.preco ?? null,
      link_externo: row.link_externo ?? null,
      foto_url: row.foto_key ? `/api/foto/${row.foto_key}` : null,
      evento_anual: Boolean(row.evento_anual),
    }));

    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
      },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: 'Não foi possível carregar a agenda agora.' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'no-store',
        },
      }
    );
  }
};
