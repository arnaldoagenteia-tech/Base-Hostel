export interface GoogleReviewItem {
  authorName: string;
  rating: number;
  text: string;
}

export const GOOGLE_REVIEWS_SUMMARY = {
  ratingDisplay: '5,0',
  ratingValue: 5,
  totalCount: 32,
  referenceDate: 'nov/2026',
  allReviewsUrl: 'https://www.google.com/maps?cid=12094250260626824329',
  writeReviewUrl: 'https://g.page/r/CYlcVrGIaNenEAE/review',
} as const;

export const REVIEWS_GOOGLE: GoogleReviewItem[] = [
  {
    authorName: 'Rafis M.',
    rating: 5,
    text: 'Tive uma experiência incrível no Base Hostel! Estive hospedado do dia 17 ao dia 20 de setembro, durante minha participação no Encontro Nacional da Global Shapers Community, e não poderia ter escolhido um lugar melhor. …',
  },
  {
    authorName: 'Jose L.',
    rating: 5,
    text: 'Simplesmente incrível, primeira vez que me hospedei em um hostel e não poderia ter sido melhor. …',
  },
  {
    authorName: 'Anna L.',
    rating: 5,
    text: 'Tive uma ótima experiência no hostel! Começando pelo atendimento e acolhimento... a equipe é sensacional! O ambiente está novinho, com estrutura aconchegante, com ar condicionado; é …',
  },
  {
    authorName: 'Lala S.',
    rating: 5,
    text: 'Que experiência maravilhosa ficar hospedada no Base Hostel! Lugar aconhegante, limpo, organizado e super bem localizado na cidade, perto de tudoo. A equipe foi muito prestativa e receptiva, o dono do hostel, Jorge, foi muito cuidadoso, …',
  },
  {
    authorName: 'Ana Clara S.',
    rating: 5,
    text: 'O hostel oferece um ambiente muito agradável, acolhedor e bem organizado. Todos os espaços são climatizados, o que torna a estadia ainda mais confortável. A recepção foi maravilhosa, assim como toda a equipe, que é muito atenciosa, educada …',
  },
  {
    authorName: 'Yas',
    rating: 5,
    text: 'Hostel 5 estrelas! Tudo muito bem organizado, limpo, agradável e confortável. Um local seguro e de qualidade, super bem localizado! Proprietário muito agradável e gentil. …',
  },
];
