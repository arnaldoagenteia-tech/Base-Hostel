import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { track } from '../lib/track';

export interface GoogleReviewItem {
  authorName: string;
  rating: number;
  text: string;
}

export const REVIEWS_GOOGLE: GoogleReviewItem[] = [
  {
    authorName: "Rafis M.",
    rating: 5,
    text: "Tive uma experiência incrível no Base Hostel! Estive hospedado do dia 17 ao dia 20 de setembro, durante minha participação no Encontro Nacional da Global Shapers Community, e não poderia ter escolhido um lugar melhor. …"
  },
  {
    authorName: "Jose L.",
    rating: 5,
    text: "Simplesmente incrível, primeira vez que me hospedei em um hostel e não poderia ter sido melhor. …"
  },
  {
    authorName: "Anna L.",
    rating: 5,
    text: "Tive uma ótima experiência no hostel! Começando pelo atendimento e acolhimento... a equipe é sensacional! O ambiente está novinho, com estrutura aconchegante, com ar condicionado; é …"
  },
  {
    authorName: "Lala S.",
    rating: 5,
    text: "Que experiência maravilhosa ficar hospedada no Base Hostel! Lugar aconhegante, limpo, organizado e super bem localizado na cidade, perto de tudoo. A equipe foi muito prestativa e receptiva, o dono do hostel, Jorge, foi muito cuidadoso, …"
  },
  {
    authorName: "Ana Clara S.",
    rating: 5,
    text: "O hostel oferece um ambiente muito agradável, acolhedor e bem organizado. Todos os espaços são climatizados, o que torna a estadia ainda mais confortável. A recepção foi maravilhosa, assim como toda a equipe, que é muito atenciosa, educada …"
  },
  {
    authorName: "Yas",
    rating: 5,
    text: "Hostel 5 estrelas! Tudo muito bem organizado, limpo, agradável e confortável. Um local seguro e de qualidade, super bem localizado! Proprietário muito agradável e gentil. …"
  }
];

const AVATAR_COLORS = ['#C4FFD6', '#A8A1FF', '#F6FF72'];

export const GoogleReviewsSection: React.FC = () => {
  return (
    <section id="avaliacoes" className="py-20 sm:py-28 md:py-32 bg-white overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3 sm:space-y-4">
          <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-1">
            Prova Social
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-base-secondary">
            Quem se hospeda recomenda
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-base-text-muted font-light leading-relaxed">
            Experiências reais de viajantes que viveram Belém a partir do Base.
          </p>
        </div>

        {/* Reputation Highlight Card */}
        <div className="max-w-4xl mx-auto bg-base-background rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 border border-base-border shadow-sm mb-10 sm:mb-14">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 text-center md:text-left">
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-amber-400 text-amber-400 sm:w-[22px] sm:h-[22px]" />
                ))}
              </div>
              <h3 className="text-xl sm:text-2xl font-display uppercase text-base-secondary">
                Base Hostel no Google
              </h3>
              <p className="text-xs sm:text-sm text-base-text-muted font-medium">
                Nota 5,0 no Google · 32 avaliações (nov/2026)
              </p>
            </div>

            <a
              href="https://www.google.com/maps?cid=12094250260626824329"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("click_avaliacoes_google", { local: "secao_avaliacoes" })}
              data-track="avaliacoes-google"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-transparent border-2 border-[#2B2B2B] text-[#2B2B2B] hover:bg-[#C4FFD6] text-xs font-bold uppercase tracking-wider px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl transition-all shadow-sm shrink-0 active:scale-95"
            >
              Ver todas as avaliações no Google <ExternalLink size={15} />
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS_GOOGLE.map((review, idx) => {
            const avatarBg = AVATAR_COLORS[idx % AVATAR_COLORS.length];
            const initial = review.authorName.charAt(0).toUpperCase();

            return (
              <div
                key={idx}
                className="bg-white p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-base-border/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] text-base-text-muted/70 font-medium tracking-wide">
                      Avaliação no Google
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#2B2B2B] leading-relaxed italic line-clamp-6">
                    "{review.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-5 mt-4 border-t border-base-border/50">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-[#2B2B2B] shrink-0 shadow-xs"
                    style={{ backgroundColor: avatarBg }}
                    aria-hidden="true"
                  >
                    {initial}
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-base-secondary leading-snug">
                      {review.authorName}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
