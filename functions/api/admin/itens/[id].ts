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

function mapItem(row: AdminItemRow) {
  return {
    ...row,
    foto_url: row.foto_key ? `/api/foto/${row.foto_key}` : null,
  };
}

export const onRequestGet = async (context: AdminContext): Promise<Response> => {
  const id = parsePositiveInt(context.params.id);
  if (!id) {
    return errorResponse('id_invalido', 400);
  }

  try {
    const row = await context.env.DB.prepare(
      `SELECT
        id, tipo, titulo, slug, descricao, texto_longo, categoria_id, subcategoria_id,
        local_nome, endereco, maps_url, lat, lng, inicio, fim, preco, link_externo,
        foto_key, status, evento_anual, criado_em, atualizado_em
      FROM itens WHERE id = ?`
    )
      .bind(id)
      .first<AdminItemRow>();

    if (!row) {
      return errorResponse('nao_encontrado', 404);
    }

    return jsonResponse({ item: mapItem(row) }, 200);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};

export const onRequestPut = async (context: AdminContext): Promise<Response> => {
  const id = parsePositiveInt(context.params.id);
  if (!id) {
    return errorResponse('id_invalido', 400);
  }

  const body = await readJsonBody(context.request);
  if (!body.ok) {
    return errorResponse(body.erro, body.status);
  }

  try {
    const existing = await context.env.DB.prepare(
      'SELECT id, foto_key FROM itens WHERE id = ?'
    )
      .bind(id)
      .first<{ id: number; foto_key: string | null }>();

    if (!existing) {
      return errorResponse('nao_encontrado', 404);
    }

    const validated = await validateItemPayload(body.data, context.env, { excludeId: id });
    if (!validated.ok) {
      return errorResponse('validacao', 400, { campos: validated.campos });
    }

    const v = validated.value;
    await context.env.DB.prepare(
      `UPDATE itens SET
        tipo = ?,
        titulo = ?,
        slug = ?,
        descricao = ?,
        texto_longo = ?,
        categoria_id = ?,
        subcategoria_id = ?,
        local_nome = ?,
        endereco = ?,
        maps_url = ?,
        lat = ?,
        lng = ?,
        inicio = ?,
        fim = ?,
        preco = ?,
        link_externo = ?,
        foto_key = ?,
        status = ?,
        evento_anual = ?,
        atualizado_em = datetime('now')
      WHERE id = ?`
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
        v.evento_anual,
        id
      )
      .run();

    // Ao trocar foto_key num PUT, apagar a foto antiga do KV
    if (existing.foto_key && existing.foto_key !== v.foto_key) {
      await context.env.FOTOS.delete(existing.foto_key);
    }

    const updated = await context.env.DB.prepare(
      `SELECT
        id, tipo, titulo, slug, descricao, texto_longo, categoria_id, subcategoria_id,
        local_nome, endereco, maps_url, lat, lng, inicio, fim, preco, link_externo,
        foto_key, status, evento_anual, criado_em, atualizado_em
      FROM itens WHERE id = ?`
    )
      .bind(id)
      .first<AdminItemRow>();

    return jsonResponse({ item: updated ? mapItem(updated) : null }, 200);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};

export const onRequestDelete = async (context: AdminContext): Promise<Response> => {
  const id = parsePositiveInt(context.params.id);
  if (!id) {
    return errorResponse('id_invalido', 400);
  }

  try {
    const existing = await context.env.DB.prepare(
      'SELECT id, foto_key FROM itens WHERE id = ?'
    )
      .bind(id)
      .first<{ id: number; foto_key: string | null }>();

    if (!existing) {
      return errorResponse('nao_encontrado', 404);
    }

    await context.env.DB.prepare('DELETE FROM itens WHERE id = ?').bind(id).run();

    if (existing.foto_key) {
      await context.env.FOTOS.delete(existing.foto_key);
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};
