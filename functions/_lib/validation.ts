import type { AdminEnv } from './types';

export const FOTO_KEY_REGEX = /^[a-z0-9-]{8,64}\.(webp|jpg)$/;
const ISO_OFFSET_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/;
const VALID_TIPOS = new Set(['lugar', 'evento', 'passeio']);
const VALID_STATUS = new Set(['rascunho', 'publicado', 'arquivado']);
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_JSON_BYTES = 32 * 1024;

export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function parsePositiveInt(value: unknown): number | null {
  if (typeof value === 'number' && Number.isInteger(value) && value > 0) {
    return value;
  }
  if (typeof value === 'string' && /^\d+$/.test(value.trim())) {
    const n = Number(value.trim());
    return Number.isSafeInteger(n) && n > 0 ? n : null;
  }
  return null;
}

export async function readJsonBody(
  request: Request,
  maxBytes = MAX_JSON_BYTES
): Promise<{ ok: boolean; data?: Record<string, unknown>; status?: number; erro?: string }> {
  const contentLength = request.headers.get('content-length');
  if (contentLength && Number(contentLength) > maxBytes) {
    return { ok: false, status: 413, erro: 'corpo_muito_grande' };
  }

  let text: string;
  try {
    text = await request.text();
  } catch {
    return { ok: false, status: 400, erro: 'json_invalido' };
  }

  const byteLen = new TextEncoder().encode(text).byteLength;
  if (byteLen > maxBytes) {
    return { ok: false, status: 413, erro: 'corpo_muito_grande' };
  }

  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, status: 400, erro: 'json_invalido' };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, status: 400, erro: 'json_invalido' };
  }
}

export interface ValidatedItemPayload {
  tipo: 'lugar' | 'evento' | 'passeio';
  titulo: string;
  slug: string;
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
  status: 'rascunho' | 'publicado' | 'arquivado';
  evento_anual: number;
}

function isValidIsoWithOffset(value: string): boolean {
  if (!ISO_OFFSET_REGEX.test(value)) return false;
  return !Number.isNaN(Date.parse(value));
}

function isValidHttpsUrl(value: string): boolean {
  if (value.length > 500) return false;
  try {
    const u = new URL(value);
    return u.protocol === 'https:';
  } catch {
    return false;
  }
}

function optionalTrimmedString(value: unknown): string | null {
  if (value === undefined || value === null) return null;
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export async function validateItemPayload(
  raw: Record<string, unknown>,
  env: AdminEnv,
  options?: { excludeId?: number }
): Promise<{ ok: boolean; value?: ValidatedItemPayload; campos?: Record<string, string> }> {
  const campos: Record<string, string> = {};

  // tipo
  const tipoRaw = typeof raw.tipo === 'string' ? raw.tipo.trim().toLowerCase() : '';
  if (!VALID_TIPOS.has(tipoRaw)) {
    campos.tipo = 'Tipo inválido. Use lugar, evento ou passeio.';
  }

  // status (default rascunho se omitido)
  const statusRaw =
    raw.status === undefined || raw.status === null || raw.status === ''
      ? 'rascunho'
      : typeof raw.status === 'string'
        ? raw.status.trim().toLowerCase()
        : '';
  if (!VALID_STATUS.has(statusRaw)) {
    campos.status = 'Status inválido. Use rascunho, publicado ou arquivado.';
  }

  // titulo
  const titulo = typeof raw.titulo === 'string' ? raw.titulo.trim() : '';
  if (titulo.length < 3 || titulo.length > 120) {
    campos.titulo = 'Título é obrigatório e deve ter entre 3 e 120 caracteres.';
  }

  // slug (auto-gerado do título se omitido)
  let slug = '';
  if (raw.slug !== undefined && raw.slug !== null && raw.slug !== '') {
    if (typeof raw.slug !== 'string') {
      campos.slug = 'Slug deve ser um texto.';
    } else {
      slug = raw.slug.trim().toLowerCase();
      if (slug.length < 3 || slug.length > 80 || !SLUG_REGEX.test(slug)) {
        campos.slug = 'Slug deve ter entre 3 e 80 caracteres (apenas letras minúsculas, números e hífens).';
      }
    }
  } else if (titulo.length >= 3) {
    slug = slugify(titulo).slice(0, 80).replace(/-+$/, '');
    if (slug.length < 3 || !SLUG_REGEX.test(slug)) {
      campos.slug = 'Não foi possível gerar um slug válido a partir do título. Informe um slug manualmente.';
    }
  } else {
    campos.slug = 'Slug é obrigatório.';
  }

  if (slug && !campos.slug) {
    const catCollision = await env.DB.prepare('SELECT id FROM categorias WHERE slug = ?')
      .bind(slug)
      .first<{ id: number }>();
    if (catCollision) {
      campos.slug = 'Este slug já é usado por uma categoria. Escolha outro endereço.';
    } else {
      const existingSlug = options?.excludeId
        ? await env.DB.prepare('SELECT id FROM itens WHERE slug = ? AND id != ?')
            .bind(slug, options.excludeId)
            .first<{ id: number }>()
        : await env.DB.prepare('SELECT id FROM itens WHERE slug = ?')
            .bind(slug)
            .first<{ id: number }>();
      if (existingSlug) {
        campos.slug = 'Já existe outro item com este slug. Escolha outro endereço.';
      }
    }
  }

  // descricao
  let descricao: string | null = null;
  if (raw.descricao !== undefined && raw.descricao !== null && raw.descricao !== '') {
    if (typeof raw.descricao !== 'string') {
      campos.descricao = 'Descrição deve ser um texto.';
    } else {
      const trimmed = raw.descricao.trim();
      if (trimmed.length > 1000) {
        campos.descricao = 'Descrição deve ter no máximo 1000 caracteres.';
      } else if (trimmed.length > 0) {
        descricao = trimmed;
      }
    }
  }

  // texto_longo
  let textoLongo: string | null = null;
  if (raw.texto_longo !== undefined && raw.texto_longo !== null && raw.texto_longo !== '') {
    if (typeof raw.texto_longo !== 'string') {
      campos.texto_longo = 'Texto longo deve ser um texto.';
    } else {
      const trimmed = raw.texto_longo.trim();
      if (trimmed.length > 5000) {
        campos.texto_longo = 'Texto longo deve ter no máximo 5000 caracteres.';
      } else if (trimmed.length > 0) {
        textoLongo = trimmed;
      }
    }
  }

  // local_nome
  let localNome: string | null = null;
  if (raw.local_nome !== undefined && raw.local_nome !== null && raw.local_nome !== '') {
    if (typeof raw.local_nome !== 'string') {
      campos.local_nome = 'Nome do local deve ser um texto.';
    } else {
      const trimmed = raw.local_nome.trim();
      if (trimmed.length > 120) {
        campos.local_nome = 'Nome do local deve ter no máximo 120 caracteres.';
      } else if (trimmed.length > 0) {
        localNome = trimmed;
      }
    }
  }

  // endereco
  let endereco: string | null = null;
  if (raw.endereco !== undefined && raw.endereco !== null && raw.endereco !== '') {
    if (typeof raw.endereco !== 'string') {
      campos.endereco = 'Endereço deve ser um texto.';
    } else {
      const trimmed = raw.endereco.trim();
      if (trimmed.length > 200) {
        campos.endereco = 'Endereço deve ter no máximo 200 caracteres.';
      } else if (trimmed.length > 0) {
        endereco = trimmed;
      }
    }
  }

  // preco
  let preco: string | null = null;
  if (raw.preco !== undefined && raw.preco !== null && raw.preco !== '') {
    if (typeof raw.preco !== 'string') {
      campos.preco = 'Preço deve ser um texto.';
    } else {
      const trimmed = raw.preco.trim();
      if (trimmed.length > 60) {
        campos.preco = 'Preço deve ter no máximo 60 caracteres.';
      } else if (trimmed.length > 0) {
        preco = trimmed;
      }
    }
  }

  // categoria_id
  const categoriaId = parsePositiveInt(raw.categoria_id);
  if (!categoriaId) {
    campos.categoria_id = 'Categoria é obrigatória.';
  } else {
    const cat = await env.DB.prepare('SELECT id FROM categorias WHERE id = ?')
      .bind(categoriaId)
      .first<{ id: number }>();
    if (!cat) {
      campos.categoria_id = 'Categoria informada não existe.';
    }
  }

  // subcategoria_id
  let subcategoriaId: number | null = null;
  if (raw.subcategoria_id !== undefined && raw.subcategoria_id !== null && raw.subcategoria_id !== '') {
    const parsedSub = parsePositiveInt(raw.subcategoria_id);
    if (!parsedSub) {
      campos.subcategoria_id = 'Subcategoria inválida.';
    } else if (categoriaId && !campos.categoria_id) {
      const sub = await env.DB.prepare(
        'SELECT id, categoria_id FROM subcategorias WHERE id = ?'
      )
        .bind(parsedSub)
        .first<{ id: number; categoria_id: number }>();
      if (!sub || sub.categoria_id !== categoriaId) {
        campos.subcategoria_id = 'Subcategoria não existe ou não pertence à categoria selecionada.';
      } else {
        subcategoriaId = parsedSub;
      }
    }
  }

  // inicio e fim
  const inicio = optionalTrimmedString(raw.inicio);
  const fim = optionalTrimmedString(raw.fim);

  if ((tipoRaw === 'evento' || tipoRaw === 'passeio') && !inicio) {
    campos.inicio = 'Data e hora de início são obrigatórias para eventos e passeios.';
  } else if (inicio && !isValidIsoWithOffset(inicio)) {
    campos.inicio = 'Início deve estar no formato ISO 8601 com fuso (ex.: 2026-12-12T19:00:00-03:00).';
  }

  if (fim) {
    if (!isValidIsoWithOffset(fim)) {
      campos.fim = 'Fim deve estar no formato ISO 8601 com fuso (ex.: 2026-12-12T22:00:00-03:00).';
    } else if (inicio && !campos.inicio && Date.parse(fim) < Date.parse(inicio)) {
      campos.fim = 'Data/hora de fim deve ser igual ou posterior ao início.';
    }
  }

  // maps_url e link_externo
  let mapsUrl: string | null = null;
  if (raw.maps_url !== undefined && raw.maps_url !== null && raw.maps_url !== '') {
    if (typeof raw.maps_url !== 'string' || !isValidHttpsUrl(raw.maps_url.trim())) {
      campos.maps_url = 'URL do mapa deve começar com https:// e ter até 500 caracteres.';
    } else {
      mapsUrl = raw.maps_url.trim();
    }
  }

  let linkExterno: string | null = null;
  if (raw.link_externo !== undefined && raw.link_externo !== null && raw.link_externo !== '') {
    if (typeof raw.link_externo !== 'string' || !isValidHttpsUrl(raw.link_externo.trim())) {
      campos.link_externo = 'Link externo deve começar com https:// e ter até 500 caracteres.';
    } else {
      linkExterno = raw.link_externo.trim();
    }
  }

  // lat e lng
  let lat: number | null = null;
  if (raw.lat !== undefined && raw.lat !== null && raw.lat !== '') {
    const n = typeof raw.lat === 'number' ? raw.lat : Number(raw.lat);
    if (!Number.isFinite(n) || n < -90 || n > 90) {
      campos.lat = 'Latitude deve ser um número entre -90 e 90.';
    } else {
      lat = n;
    }
  }

  let lng: number | null = null;
  if (raw.lng !== undefined && raw.lng !== null && raw.lng !== '') {
    const n = typeof raw.lng === 'number' ? raw.lng : Number(raw.lng);
    if (!Number.isFinite(n) || n < -180 || n > 180) {
      campos.lng = 'Longitude deve ser um número entre -180 e 180.';
    } else {
      lng = n;
    }
  }

  // foto_key
  let fotoKey: string | null = null;
  if (raw.foto_key !== undefined && raw.foto_key !== null && raw.foto_key !== '') {
    if (typeof raw.foto_key !== 'string' || !FOTO_KEY_REGEX.test(raw.foto_key.trim())) {
      campos.foto_key = 'Chave da foto inválida.';
    } else {
      const key = raw.foto_key.trim();
      const exists = await env.FOTOS.get(key, 'arrayBuffer');
      if (!exists) {
        campos.foto_key = 'Foto informada não foi encontrada.';
      } else {
        fotoKey = key;
      }
    }
  }

  // evento_anual (0 ou 1; sempre 0 para lugar)
  let eventoAnual = 0;
  if (raw.evento_anual !== undefined && raw.evento_anual !== null && raw.evento_anual !== '') {
    if (
      raw.evento_anual === true ||
      raw.evento_anual === 1 ||
      raw.evento_anual === '1' ||
      raw.evento_anual === 'true'
    ) {
      eventoAnual = tipoRaw === 'lugar' ? 0 : 1;
    } else if (
      raw.evento_anual === false ||
      raw.evento_anual === 0 ||
      raw.evento_anual === '0' ||
      raw.evento_anual === 'false'
    ) {
      eventoAnual = 0;
    } else {
      campos.evento_anual = 'Valor inválido para evento anual.';
    }
  }

  if (Object.keys(campos).length > 0) {
    return { ok: false, campos };
  }

  return {
    ok: true,
    value: {
      tipo: tipoRaw as 'lugar' | 'evento' | 'passeio',
      titulo,
      slug,
      descricao,
      texto_longo: textoLongo,
      categoria_id: categoriaId!,
      subcategoria_id: subcategoriaId,
      local_nome: localNome,
      endereco,
      maps_url: mapsUrl,
      lat,
      lng,
      inicio,
      fim,
      preco,
      link_externo: linkExterno,
      foto_key: fotoKey,
      status: statusRaw as 'rascunho' | 'publicado' | 'arquivado',
      evento_anual: eventoAnual,
    },
  };
}
