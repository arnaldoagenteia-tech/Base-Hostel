import React from 'react';
import { Coffee } from 'lucide-react';
import { CAFE_INFO, DIARIAS_ITEMS, DIARIAS_OBSERVACAO } from '../data/diarias';
import { buildHqBedsUrl, track } from '../lib/track';

export const DiariasSection: React.FC = () => {
  return (
    <section
      id="diarias"
      aria-labelledby="diarias-heading"
      className="py-20 sm:py-28 md:py-32 bg-base-background overflow-hidden w-full"
    >
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3 sm:space-y-4">
          <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-1">
            Tarifas Transparentes
          </span>
          <h2
            id="diarias-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-base-secondary"
          >
            Diárias
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-base-text-muted font-light leading-relaxed">
            Compare os valores sem café e com café da manhã antes de reservar.
          </p>

          {/* Selo do café da manhã */}
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 bg-[#E8FFF0] text-[#2B2B2B] border border-[#2B2B2B]/15 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full">
              <Coffee size={16} className="shrink-0 text-[#2B2B2B]" aria-hidden="true" />
              {CAFE_INFO.selo}
            </span>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-3xl border border-base-border shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              Tabela de valores das diárias do Base Hostel comparando opções sem café e com café da manhã
            </caption>
            <thead>
              <tr className="border-b border-base-border bg-base-background/60">
                <th
                  scope="col"
                  className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-base-secondary"
                >
                  Quarto
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-base-secondary text-center"
                >
                  Sem café
                </th>
                <th
                  scope="col"
                  className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#2B2B2B] text-center bg-[#E8FFF0]/70"
                >
                  Com café da manhã
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-border/70">
              {DIARIAS_ITEMS.map((item) => (
                <tr key={item.id} className="hover:bg-base-background/30 transition-colors">
                  <th scope="row" className="py-5 px-6 font-semibold text-base text-base-secondary">
                    {item.quarto}
                    {item.subtitulo && (
                      <span className="ml-1.5 text-xs font-normal text-base-text-muted">
                        ({item.subtitulo})
                      </span>
                    )}
                  </th>
                  <td className="py-5 px-6 text-center text-lg font-bold text-base-secondary">
                    {item.semCafe}
                  </td>
                  <td className="py-5 px-6 text-center text-lg font-bold text-[#2B2B2B] bg-[#E8FFF0]/45">
                    {item.comCafe}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards (sem rolagem horizontal) */}
        <div className="md:hidden space-y-3.5">
          {DIARIAS_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-base-border shadow-sm p-4 space-y-3"
            >
              <div>
                <h3 className="text-base font-bold text-base-secondary leading-snug">
                  {item.quarto}
                  {item.subtitulo && (
                    <span className="ml-1 text-xs font-normal text-base-text-muted">
                      ({item.subtitulo})
                    </span>
                  )}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-base-background/70 border border-base-border/70 p-3 text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-base-text-muted mb-1">
                    Sem café
                  </p>
                  <p className="text-lg font-bold text-base-secondary">{item.semCafe}</p>
                </div>

                <div className="rounded-xl bg-[#E8FFF0]/70 border border-[#2B2B2B]/15 p-3 text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2B2B2B] mb-1">
                    Com café da manhã
                  </p>
                  <p className="text-lg font-bold text-[#2B2B2B]">{item.comCafe}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Observação + CTA Reservar */}
        <div className="mt-8 sm:mt-10 text-center space-y-5">
          <p className="text-xs sm:text-sm text-base-text-muted max-w-xl mx-auto leading-relaxed">
            {DIARIAS_OBSERVACAO}
          </p>

          <div>
            <a
              href={buildHqBedsUrl('https://booking.hqbeds.com.br/basehostel')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('click_reservar', { local: 'diarias' })}
              data-track="reservar-diarias"
              className="inline-flex items-center justify-center bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              Reservar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
