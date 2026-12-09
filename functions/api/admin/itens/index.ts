import { errorResponse, jsonResponse, type AdminContext } from '../../../_lib/types';
import { parsePositiveInt, readJsonBody, validateItemPayload } from '../../../_lib/validation';

interface AdminItemRow {
  id: number;
  tipo: string;
  titulo: string;
  slug: string | null;
  descricao: string | null;
  texto_longo: string | null;
  categoria_id: number;
  subcategoria_id: number | null;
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
  status: string;
  evento_anual: number;
  criado_em: string;
  atualizado_em: string;
}

const VALID_STATUS = new Set(['rascunho', 'publicado', 'arquivado']);
const VALID_TIPOS = new Set(['lugar', 'evento', 'passeio']);

function mapItem(row: AdminItemRow) {
  return {
    ...row,
    foto_url: row.foto_key ? `/api/foto/${row.foto_key}` : null,
  };
}

export const onRequestGet = async (context: AdminContext): Promise<Response> => {
  try {
    const url = new URL(context.request.url);
    const rawStatus = url.searchParams.get('status')?.trim().toLowerCase() ?? '';
    const rawTipo = url.searchParams.get('tipo')?.trim().toLowerCase() ?? '';
    const rawCatId = url.searchParams.get('categoria_id');

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (VALID_STATUS.has(rawStatus)) {
      conditions.push('status = ?');
      params.push(rawStatus);
    }

    if (VALID_TIPOS.has(rawTipo)) {
      conditions.push('tipo = ?');
      params.push(rawTipo);
    }

    const catId = rawCatId ? parsePositiveInt(rawCatId) : null;
    if (catId) {
      conditions.push('categoria_id = ?');
      params.push(catId);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `
      SELECT
        id, tipo, titulo, slug, descricao, texto_longo, categoria_id, subcategoria_id,
        local_nome, endereco, maps_url, lat, lng, inicio, fim, preco, link_externo,
        foto_key, status, evento_anual, criado_em, atualizado_em
      FROM itens
      ${whereClause}
      ORDER BY atualizado_em DESC, id DESC
      LIMIT 500
    `;

    const stmt = context.env.DB.prepare(sql);
    const { results } = params.length > 0
      ? await stmt.bind(...params).all<AdminItemRow>()
      : await stmt.all<AdminItemRow>();

    return jsonResponse({ itens: (results ?? []).map(mapItem) }, 200);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};

export const onRequestPost = async (context: AdminContext): Promise<Response> => {
  const body = await readJsonBody(context.request);
  if (!body.ok) {
    return errorResponse(body.erro, body.status);
  }

  try {
    const validated = await validateItemPayload(body.data, context.env);
    if (!validated.ok) {
      return errorResponse('validacao', 400, { campos: validated.campos });
    }

    const v = validated.value;
    const result = await context.env.DB.prepare(
      `INSERT INTO itens (
        tipo, titulo, slug, descricao, texto_longo, categoria_id, subcategoria_id,
        local_nome, endereco, maps_url, lat, lng, inicio, fim, preco,
        link_externo, foto_key, status, evento_anual
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
      .bind(
        v.tipo,
        v.titulo,
        v.slug,
        v.descricao,
        v.texto_longo,
        v.categoria_id,
        v.subcategoria_id,
        v.local_nome,
        v.endereco,
        v.maps_url,
        v.lat,
        v.lng,
        v.inicio,
        v.fim,
        v.preco,
        v.link_externo,
        v.foto_key,
        v.status,
        v.evento_anual
      )
      .run();

    const id = result.meta?.last_row_id;
    const created = await context.env.DB.prepare(
      `SELECT
        id, tipo, titulo, slug, descricao, texto_longo, categoria_id, subcategoria_id,
        local_nome, endereco, maps_url, lat, lng, inicio, fim, preco, link_externo,
        foto_key, status, evento_anual, criado_em, atualizado_em
      FROM itens WHERE id = ?`
    )
      .bind(id)
      .first<AdminItemRow>();

    return jsonResponse({ item: created ? mapItem(created) : null }, 201);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};
