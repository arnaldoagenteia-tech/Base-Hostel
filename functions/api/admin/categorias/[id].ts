import { errorResponse, jsonResponse, type AdminContext } from '../../../_lib/types';
import { parsePositiveInt, readJsonBody, slugify } from '../../../_lib/validation';

interface CategoriaRow {
  id: number;
  nome: string;
  slug: string;
  ordem: number;
}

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
    const current = await context.env.DB.prepare(
      'SELECT id, nome, slug, ordem FROM categorias WHERE id = ?'
    )
      .bind(id)
      .first<CategoriaRow>();

    if (!current) {
      return errorResponse('nao_encontrado', 404);
    }

    const campos: Record<string, string> = {};
    let nome = current.nome;
    let slug = current.slug;
    let ordem = current.ordem;

    if (body.data.nome !== undefined) {
      const trimmed = typeof body.data.nome === 'string' ? body.data.nome.trim() : '';
      if (trimmed.length < 2 || trimmed.length > 60) {
        campos.nome = 'Nome deve ter entre 2 e 60 caracteres.';
      } else {
        nome = trimmed;
        slug = slugify(trimmed);
        if (!slug) {
          campos.nome = 'Nome inválido para geração de slug.';
        }
      }
    }

    if (body.data.ordem !== undefined) {
      const parsedOrdem = Number(body.data.ordem);
      if (!Number.isInteger(parsedOrdem) || parsedOrdem < 0 || parsedOrdem > 9999) {
        campos.ordem = 'Ordem deve ser um número inteiro entre 0 e 9999.';
      } else {
        ordem = parsedOrdem;
      }
    }

    if (Object.keys(campos).length > 0) {
      return errorResponse('validacao', 400, { campos });
    }

    if (slug !== current.slug) {
      const conflict = await context.env.DB.prepare(
        'SELECT id FROM categorias WHERE slug = ? AND id != ?'
      )
        .bind(slug, id)
        .first<{ id: number }>();
      if (conflict) {
        return errorResponse('conflito', 409, {
          campos: { nome: 'Já existe outra categoria com este slug.' },
        });
      }
    }

    await context.env.DB.prepare(
      'UPDATE categorias SET nome = ?, slug = ?, ordem = ? WHERE id = ?'
    )
      .bind(nome, slug, ordem, id)
      .run();

    const updated = await context.env.DB.prepare(
      'SELECT id, nome, slug, ordem FROM categorias WHERE id = ?'
    )
      .bind(id)
      .first<CategoriaRow>();

    return jsonResponse({ categoria: updated }, 200);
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
    const current = await context.env.DB.prepare('SELECT id FROM categorias WHERE id = ?')
      .bind(id)
      .first<{ id: number }>();

    if (!current) {
      return errorResponse('nao_encontrado', 404);
    }

    const itensCount = await context.env.DB.prepare(
      'SELECT COUNT(*) AS total FROM itens WHERE categoria_id = ?'
    )
      .bind(id)
      .first<{ total: number }>();

    const subsCount = await context.env.DB.prepare(
      'SELECT COUNT(*) AS total FROM subcategorias WHERE categoria_id = ?'
    )
      .bind(id)
      .first<{ total: number }>();

    if ((itensCount?.total ?? 0) > 0 || (subsCount?.total ?? 0) > 0) {
      return errorResponse('categoria_em_uso', 409);
    }

    await context.env.DB.prepare('DELETE FROM categorias WHERE id = ?').bind(id).run();
    return jsonResponse({ ok: true }, 200);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};
