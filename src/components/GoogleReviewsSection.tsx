import React from 'react';
import { Star, ExternalLink } from 'lucide-react';

export interface GoogleReviewItem {
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  relativeTimeDescription?: string;
  text: string;
}

export interface GoogleReviewsSectionProps {
  rating?: number;
  userRatingCount?: number;
  reviews?: GoogleReviewItem[];
  googleMapsUri?: string;
}

export const GoogleReviewsSection: React.FC<GoogleReviewsSectionProps> = ({
  rating,
  userRatingCount,
  reviews = [],
  googleMapsUri = "https://www.google.com/maps/search/?api=1&query=Rua+Gama+Abreu,+138+-+Batista+Campos,+Bel%C3%A9m+-+PA"
}) => {
  const hasDynamicReviews = reviews && reviews.length > 0;

  return (
    <section id="avaliacoes" className="py-20 sm:py-28 md:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-base-primary">
            Prova Social
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-base-secondary">
            Quem se hospeda recomenda
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-base-text-muted font-light leading-relaxed">
            Experiências de quem já passou pelo Base.
          </p>
        </div>

        {/* Reputation Highlight Card */}
        <div className="max-w-4xl mx-auto bg-base-background rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 md:p-12 border border-base-border shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 text-center md:text-left">
            <div className="space-y-2.5 sm:space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-amber-400 text-amber-400 sm:w-[22px] sm:h-[22px]" />
                ))}
              </div>
              <h3 className="text-xl sm:text-2xl font-display uppercase text-base-secondary">
                Base Hostel no Google
              </h3>
              <p className="text-xs sm:text-sm text-base-text-muted max-w-lg">
                {rating !== undefined && userRatingCount !== undefined
                  ? `${rating.toFixed(1)} no Google (${userRatingCount} avaliações oficiais)`
                  : "Acompanhe as experiências reais e avaliações dos viajantes que se hospedaram conosco em Belém."}
              </p>
            </div>

            <a
              href={googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-base-secondary hover:bg-base-secondary/90 text-white text-xs font-bold uppercase tracking-wider px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl transition-all shadow-md shrink-0 active:scale-95"
            >
              Ver avaliações no Google <ExternalLink size={15} />
            </a>
          </div>

          {/* Dynamic Reviews Grid (Prepared for Google Places API) */}
          {hasDynamicReviews && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-base-border">
              {reviews.slice(0, 3).map((review, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 sm:p-6 rounded-2xl border border-base-border/70 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(review.rating || 5)].map((_, i) => (
                        <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-base-text-muted leading-relaxed line-clamp-4 italic">
                      "{review.text}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    {review.authorPhotoUrl ? (
                      <img
                        src={review.authorPhotoUrl}
                        alt={review.authorName}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-base-background border border-base-border flex items-center justify-center text-xs font-bold text-base-secondary">
                        {review.authorName.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold text-base-secondary">{review.authorName}</p>
                      {review.relativeTimeDescription && (
                        <p className="text-[10px] text-base-text-muted">{review.relativeTimeDescription}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

