import { errorResponse, jsonResponse, type AdminContext } from '../../../_lib/types';
import { readJsonBody, slugify } from '../../../_lib/validation';

interface CategoriaRow {
  id: number;
  nome: string;
  slug: string;
  ordem: number;
}

interface SubcategoriaRow {
  id: number;
  categoria_id: number;
  nome: string;
  slug: string;
  ordem: number;
}

export const onRequestGet = async (context: AdminContext): Promise<Response> => {
  try {
    const { results: cats } = await context.env.DB.prepare(
      'SELECT id, nome, slug, ordem FROM categorias ORDER BY ordem ASC, nome ASC'
    ).all<CategoriaRow>();

    const { results: subs } = await context.env.DB.prepare(
      'SELECT id, categoria_id, nome, slug, ordem FROM subcategorias ORDER BY ordem ASC, nome ASC'
    ).all<SubcategoriaRow>();

    const subsByCat = new Map<number, SubcategoriaRow[]>();
    for (const sub of subs ?? []) {
      const list = subsByCat.get(sub.categoria_id) ?? [];
      list.push(sub);
      subsByCat.set(sub.categoria_id, list);
    }

    const categorias = (cats ?? []).map((c) => ({
      ...c,
      subcategorias: subsByCat.get(c.id) ?? [],
    }));

    return jsonResponse({ categorias }, 200);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};

export const onRequestPost = async (context: AdminContext): Promise<Response> => {
  const body = await readJsonBody(context.request);
  if (!body.ok) {
    return errorResponse(body.erro, body.status);
  }

  const nome = typeof body.data.nome === 'string' ? body.data.nome.trim() : '';
  if (nome.length < 2 || nome.length > 60) {
    return errorResponse('validacao', 400, {
      campos: { nome: 'Nome é obrigatório e deve ter entre 2 e 60 caracteres.' },
    });
  }

  const slug = slugify(nome);
  if (!slug) {
    return errorResponse('validacao', 400, {
      campos: { nome: 'Nome inválido para geração de slug.' },
    });
  }

  let ordem = 0;
  if (body.data.ordem !== undefined && body.data.ordem !== null) {
    const parsedOrdem = Number(body.data.ordem);
    if (!Number.isInteger(parsedOrdem) || parsedOrdem < 0 || parsedOrdem > 9999) {
      return errorResponse('validacao', 400, {
        campos: { ordem: 'Ordem deve ser um número inteiro entre 0 e 9999.' },
      });
    }
    ordem = parsedOrdem;
  }

  try {
    const existing = await context.env.DB.prepare('SELECT id FROM categorias WHERE slug = ?')
      .bind(slug)
      .first<{ id: number }>();

    if (existing) {
      return errorResponse('conflito', 409, {
        campos: { nome: 'Já existe uma categoria com este slug.' },
      });
    }

    const result = await context.env.DB.prepare(
      'INSERT INTO categorias (nome, slug, ordem) VALUES (?, ?, ?)'
    )
      .bind(nome, slug, ordem)
      .run();

    const id = result.meta?.last_row_id;
    const created = await context.env.DB.prepare(
      'SELECT id, nome, slug, ordem FROM categorias WHERE id = ?'
    )
      .bind(id)
      .first<CategoriaRow>();

    return jsonResponse({ categoria: created }, 201);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};
