import React from 'react';
import { Star, ExternalLink, MessageCircle } from 'lucide-react';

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
    <section id="avaliacoes" className="py-32 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-base-primary">
            Prova Social
          </span>
          <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight text-base-secondary">
            Quem se hospeda recomenda
          </h2>
          <p className="text-sm md:text-base text-base-text-muted font-light leading-relaxed">
            Experiências de quem já passou pelo Base.
          </p>
        </div>

        {/* Reputation Highlight Card */}
        <div className="max-w-4xl mx-auto bg-base-background rounded-[2.5rem] p-8 md:p-12 border border-base-border shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={22} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <h3 className="text-2xl font-display uppercase text-base-secondary">
                Base Hostel no Google
              </h3>
              <p className="text-xs md:text-sm text-base-text-muted">
                {rating !== undefined && userRatingCount !== undefined
                  ? `${rating.toFixed(1)} no Google (${userRatingCount} avaliações oficiais)`
                  : "Acompanhe as experiências reais e avaliações dos viajantes que se hospedaram conosco em Belém."}
              </p>
            </div>

            <a
              href={googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-base-secondary hover:bg-base-secondary/90 text-white text-xs font-bold uppercase tracking-wider px-7 py-4 rounded-xl transition-all shadow-md shrink-0 active:scale-95"
            >
              Ver avaliações no Google <ExternalLink size={16} />
            </a>
          </div>

          {/* Dynamic Reviews Grid (Prepared for Google Places API) */}
          {hasDynamicReviews && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 pt-8 border-t border-base-border">
              {reviews.slice(0, 3).map((review, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-base-border/70 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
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
