import { errorResponse, jsonResponse, type AdminContext } from '../../../_lib/types';
import { parsePositiveInt, readJsonBody, slugify } from '../../../_lib/validation';

interface SubcategoriaRow {
  id: number;
  categoria_id: number;
  nome: string;
  slug: string;
  ordem: number;
}

export const onRequestPost = async (context: AdminContext): Promise<Response> => {
  const body = await readJsonBody(context.request);
  if (!body.ok) {
    return errorResponse(body.erro, body.status);
  }

  const campos: Record<string, string> = {};
  const categoriaId = parsePositiveInt(body.data.categoria_id);
  if (!categoriaId) {
    campos.categoria_id = 'Categoria é obrigatória.';
  }

  const nome = typeof body.data.nome === 'string' ? body.data.nome.trim() : '';
  if (nome.length < 2 || nome.length > 60) {
    campos.nome = 'Nome é obrigatório e deve ter entre 2 e 60 caracteres.';
  }

  const slug = slugify(nome);
  if (!campos.nome && !slug) {
    campos.nome = 'Nome inválido para geração de slug.';
  }

  let ordem = 0;
  if (body.data.ordem !== undefined && body.data.ordem !== null) {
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

  try {
    const cat = await context.env.DB.prepare('SELECT id FROM categorias WHERE id = ?')
      .bind(categoriaId)
      .first<{ id: number }>();

    if (!cat) {
      return errorResponse('validacao', 400, {
        campos: { categoria_id: 'Categoria informada não existe.' },
      });
    }

    const existing = await context.env.DB.prepare(
      'SELECT id FROM subcategorias WHERE categoria_id = ? AND slug = ?'
    )
      .bind(categoriaId, slug)
      .first<{ id: number }>();

    if (existing) {
      return errorResponse('conflito', 409, {
        campos: { nome: 'Já existe uma subcategoria com este slug nesta categoria.' },
      });
    }

    const result = await context.env.DB.prepare(
      'INSERT INTO subcategorias (categoria_id, nome, slug, ordem) VALUES (?, ?, ?, ?)'
    )
      .bind(categoriaId, nome, slug, ordem)
      .run();

    const id = result.meta?.last_row_id;
    const created = await context.env.DB.prepare(
      'SELECT id, categoria_id, nome, slug, ordem FROM subcategorias WHERE id = ?'
    )
      .bind(id)
      .first<SubcategoriaRow>();

    return jsonResponse({ subcategoria: created }, 201);
  } catch {
    return errorResponse('erro_interno', 500);
  }
};
