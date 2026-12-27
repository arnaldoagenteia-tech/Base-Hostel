export class SessionExpiredError extends Error {
  constructor() {
    super('Sessão expirada');
    this.name = 'SessionExpiredError';
  }
}

export class ValidationError extends Error {
  campos: Record<string, string>;
  constructor(campos: Record<string, string>) {
    super('Verifique os campos destacados.');
    this.name = 'ValidationError';
    this.campos = campos;
  }
}

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

const FRIENDLY_ERROR_MAP: Record<string, string> = {
  categoria_em_uso: 'Não é possível excluir: esta categoria está em uso por itens ou subcategorias.',
  subcategoria_em_uso: 'Não é possível excluir: esta subcategoria está em uso por itens.',
  conflito: 'Já existe um registro com esse nome.',
  nao_encontrado: 'Registro não encontrado.',
  origem_invalida: 'Requisição bloqueada por segurança. Recarregue a página e tente novamente.',
  email_sem_permissao: 'Este e-mail não tem permissão para o painel',
  arquivo_muito_grande: 'A foto ultrapassou o limite de 1,5 MB.',
  tipo_arquivo_nao_suportado: 'Formato de foto não suportado. Use WebP ou JPEG.',
  assinatura_webp_invalida: 'O arquivo enviado não é uma imagem WebP válida.',
  assinatura_jpeg_invalida: 'O arquivo enviado não é uma imagem JPEG válida.',
  erro_interno: 'Ocorreu um erro no servidor. Tente novamente em instantes.',
};

export async function apiFetch<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'same-origin',
    ...init,
    headers: {
      ...(init?.body && typeof init.body === 'string'
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...(init?.headers ?? {}),
    },
  });

  if (res.status === 401) {
    throw new SessionExpiredError();
  }

  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    // resposta sem JSON
  }

  if (!res.ok) {
    if (res.status === 400 && data.erro === 'validacao' && data.campos && typeof data.campos === 'object') {
      throw new ValidationError(data.campos as Record<string, string>);
    }
    const code = typeof data.erro === 'string' ? data.erro : 'erro_desconhecido';
    const message =
      FRIENDLY_ERROR_MAP[code] ||
      'Não foi possível concluir a operação agora. Tente novamente.';
    throw new ApiError(res.status, code, message);
  }

  return data as T;
}
