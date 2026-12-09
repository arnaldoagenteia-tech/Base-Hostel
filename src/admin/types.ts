export type ItemTipo = 'lugar' | 'evento' | 'passeio';
export type ItemStatus = 'rascunho' | 'publicado' | 'arquivado';

export interface AdminSubcategoria {
  id: number;
  categoria_id: number;
  nome: string;
  slug: string;
  ordem: number;
}

export interface AdminCategoria {
  id: number;
  nome: string;
  slug: string;
  ordem: number;
  subcategorias: AdminSubcategoria[];
}

export interface AdminItem {
  id: number;
  tipo: ItemTipo;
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
  foto_url: string | null;
  status: ItemStatus;
  evento_anual: number;
  criado_em: string;
  atualizado_em: string;
}

export interface ItemPayload {
  tipo: ItemTipo;
  titulo: string;
  slug: string;
  descricao: string | null;
  texto_longo: string | null;
  categoria_id: number;
  subcategoria_id: number | null;
  local_nome: string | null;
  endereco: string | null;
  maps_url: string | null;
  inicio: string | null;
  fim: string | null;
  preco: string | null;
  link_externo: string | null;
  foto_key: string | null;
  status: ItemStatus;
  evento_anual: number;
}
