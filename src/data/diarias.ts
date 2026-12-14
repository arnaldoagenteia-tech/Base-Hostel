export interface DiariaItem {
  id: string;
  quarto: string;
  subtitulo?: string;
  semCafe: string;
  comCafe: string;
}

export const CAFE_INFO = {
  valor: 'R$ 25',
  detalhe: 'por pessoa/dia',
  horario: '7h30 às 10h',
  selo: 'Café da manhã: R$ 25 por pessoa · 7h30 às 10h',
} as const;

export const DIARIAS_OBSERVACAO =
  'Valores por diária. Podem variar em datas especiais; o valor final aparece na reserva.';

export const DIARIAS_ITEMS: DiariaItem[] = [
  {
    id: 'compartilhado',
    quarto: 'Quarto compartilhado',
    subtitulo: 'por pessoa',
    semCafe: 'R$ 95',
    comCafe: 'R$ 120',
  },
  {
    id: 'privativo-1',
    quarto: 'Quarto privativo 1 pessoa',
    semCafe: 'R$ 150',
    comCafe: 'R$ 175',
  },
  {
    id: 'privativo-2',
    quarto: 'Quarto privativo 2 pessoas',
    semCafe: 'R$ 200',
    comCafe: 'R$ 250',
  },
  {
    id: 'privativo-3',
    quarto: 'Quarto privativo 3 pessoas',
    semCafe: 'R$ 250',
    comCafe: 'R$ 325',
  },
];
