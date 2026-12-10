import React from 'react';
import { Star, ExternalLink, PenLine } from 'lucide-react';
import { track } from '../lib/track';
import {
  GOOGLE_REVIEWS_SUMMARY,
  REVIEWS_GOOGLE,
  type GoogleReviewItem,
} from '../data/avaliacoes';

export { REVIEWS_GOOGLE, type GoogleReviewItem };

const AVATAR_COLORS = ['#C4FFD6', '#A8A1FF', '#F6FF72'];

const GoogleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
    />
  </svg>
);

export const GoogleReviewsSection: React.FC = () => {
  const {
    ratingDisplay,
    ratingValue,
    totalCount,
    referenceDate,
    allReviewsUrl,
    writeReviewUrl,
  } = GOOGLE_REVIEWS_SUMMARY;

  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-heading"
      className="py-20 sm:py-28 md:py-32 bg-white overflow-hidden w-full"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3 sm:space-y-4">
          <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-1">
            Avaliações no Google
          </span>
          <h2
            id="avaliacoes-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-base-secondary"
          >
            Quem se hospeda recomenda
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-base-text-muted font-light leading-relaxed">
            Experiências reais de viajantes que viveram Belém a partir do Base.
          </p>
        </div>

        {/* Reputation Highlight Card */}
        <div className="max-w-4xl mx-auto bg-base-background rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 md:p-10 border border-base-border shadow-sm mb-8 sm:mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
              <div className="text-5xl sm:text-6xl font-display font-bold text-base-secondary leading-none tracking-tight">
                {ratingDisplay}
              </div>

              <div className="space-y-1.5">
                <div
                  className="flex items-center justify-center sm:justify-start gap-1 text-amber-400"
                  aria-label={`Nota ${ratingDisplay} de 5 estrelas`}
                >
                  {[...Array(ratingValue)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-amber-400 text-amber-400 sm:w-[22px] sm:h-[22px]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <GoogleIcon className="w-4 h-4 shrink-0" />
                  <p className="text-sm sm:text-base font-bold text-base-secondary">
                    {totalCount} avaliações no Google
                  </p>
                </div>

                <p className="text-[11px] sm:text-xs text-base-text-muted">
                  Referência: {referenceDate}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
              <a
                href={writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('click_avaliar_google', { local: 'secao_avaliacoes' })}
                data-track="avaliar-google"
                aria-label="Avaliar o Base Hostel no Google (abre em nova aba)"
                className="inline-flex items-center justify-center gap-2 bg-[#2B2B2B] text-white hover:bg-[#3f3f3f] text-xs font-bold uppercase tracking-wider px-5 sm:px-6 py-3.5 rounded-xl transition-all shadow-sm active:scale-95"
              >
                <PenLine size={15} aria-hidden="true" />
                Avaliar no Google
              </a>

              <a
                href={allReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('click_avaliacoes_google', { local: 'secao_avaliacoes' })}
                data-track="avaliacoes-google"
                aria-label="Ver todas as avaliações do Base Hostel no Google (abre em nova aba)"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-[#2B2B2B] text-[#2B2B2B] hover:bg-[#C4FFD6] text-xs font-bold uppercase tracking-wider px-5 sm:px-6 py-3.5 rounded-xl transition-all shadow-sm active:scale-95"
              >
                Ver todas no Google
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile swipe hint */}
        <p className="md:hidden text-xs text-base-text-muted text-center mb-3">
          Deslize para ler mais avaliações →
        </p>

        {/* Reviews Carousel (mobile) / Grid (desktop) */}
        <div
          role="region"
          aria-label="Comentários de hóspedes no Google"
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 scroll-pl-4 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
        >
          {REVIEWS_GOOGLE.map((review, idx) => {
            const avatarBg = AVATAR_COLORS[idx % AVATAR_COLORS.length];
            const initial = review.authorName.charAt(0).toUpperCase();

            return (
              <article
                key={review.authorName}
                className="snap-start shrink-0 w-[84%] sm:w-[68%] md:w-auto bg-white p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-base-border/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className="flex items-center gap-1 text-amber-400"
                      aria-label={`${review.rating} de 5 estrelas`}
                    >
                      {[...Array(review.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          className="fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-base-text-muted font-medium tracking-wide">
                      <GoogleIcon className="w-3.5 h-3.5" />
                      Google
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
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
