export interface GuiaItem {
  id: number;
  tipo: 'lugar' | 'evento' | 'passeio';
  titulo: string;
  slug: string | null;
  descricao: string | null;
  categoria: {
    nome: string;
    slug: string;
  };
  subcategoria: string | null;
  endereco: string | null;
  maps_url: string | null;
  inicio: string | null;
  fim: string | null;
  preco: string | null;
  link_externo: string | null;
  foto_url: string | null;
}

export type FiltroTempo = 'todos' | 'hoje' | 'semana' | 'fimdesemana' | 'lugares';

export const CATEGORIAS_GUIA = [
  { slug: 'cultura', nome: 'Cultura' },
  { slug: 'gastronomia', nome: 'Gastronomia' },
  { slug: 'noite', nome: 'Noite' },
  { slug: 'lazer', nome: 'Lazer' },
  { slug: 'academico', nome: 'Acadêmico' },
  { slug: 'passeios', nome: 'Passeios' },
] as const;

export const WHATSAPP_NUMBER = '5591985507873';
