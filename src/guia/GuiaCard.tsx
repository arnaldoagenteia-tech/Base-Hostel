import React from 'react';
import { Calendar, MapPin, Tag, ExternalLink, MessageCircle, Navigation } from 'lucide-react';
import { GuiaItem, WHATSAPP_NUMBER } from './types';
import { track } from '../lib/track';

export function formatDataPtBr(isoString: string | null): string | null {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;

  const weekday = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    timeZone: 'America/Belem',
  })
    .format(date)
    .replace(/\.$/, '');

  const dayMonth = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'America/Belem',
  }).format(date);

  const timeParts = new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'America/Belem',
  }).formatToParts(date);

  const hour = timeParts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = timeParts.find((p) => p.type === 'minute')?.value ?? '00';
  const timeFormatted = minute === '00' ? `${hour}h` : `${hour}h${minute}`;

  return `${weekday}, ${dayMonth} · ${timeFormatted}`;
}

function getMapsHref(item: GuiaItem): string | null {
  if (item.maps_url) return item.maps_url;
  if (item.endereco) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.endereco)}`;
  }
  return null;
}

function getWhatsappPasseioHref(item: GuiaItem, dataFormatada: string | null): string {
  const dataSufixo = dataFormatada ? ` (${dataFormatada})` : '';
  const mensagem = `Olá! Quero participar do passeio: ${item.titulo}${dataSufixo}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

interface GuiaCardProps {
  item: GuiaItem;
}

export const GuiaCard: React.FC<GuiaCardProps> = ({ item }) => {
  const dataFormatada = formatDataPtBr(item.inicio);
  const mapsHref = getMapsHref(item);
  const inicialCategoria = (item.categoria.nome?.trim().charAt(0) || 'B').toUpperCase();
  const itemHref = item.slug ? `/o-que-fazer/${item.slug}` : null;
  const categoriaHref = `/o-que-fazer/${item.categoria.slug}`;

  return (
    <article className="bg-white rounded-2xl border border-base-border overflow-hidden flex flex-col card-hover-elevation">
      {/* Foto ou placeholder menta */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#C4FFD6]">
        {itemHref ? (
          <a href={itemHref} className="block w-full h-full" aria-label={item.titulo}>
            {item.foto_url ? (
              <img
                src={item.foto_url}
                alt={item.titulo}
                width={1600}
                height={1000}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center bg-[#C4FFD6] select-none"
                aria-hidden="true"
              >
                <span className="font-display text-5xl font-semibold text-[#2B2B2B]/80">
                  {inicialCategoria}
                </span>
              </div>
            )}
          </a>
        ) : item.foto_url ? (
          <img
            src={item.foto_url}
            alt={item.titulo}
            width={1600}
            height={1000}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center bg-[#C4FFD6] select-none"
            aria-hidden="true"
          >
            <span className="font-display text-5xl font-semibold text-[#2B2B2B]/80">
              {inicialCategoria}
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <a
            href={categoriaHref}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#2B2B2B] text-white hover:text-[#F6FF72] transition-colors"
          >
            {item.categoria.nome}
          </a>
          {item.subcategoria && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-[#2B2B2B]">
              {item.subcategoria}
            </span>
          )}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
        <div>
          <h2 className="font-display text-base sm:text-lg font-semibold text-[#2B2B2B] leading-snug break-words">
            {itemHref ? (
              <a href={itemHref} className="hover:underline underline-offset-2">
                {item.titulo}
              </a>
            ) : (
              item.titulo
            )}
          </h2>
          {item.descricao && (
            <p className="mt-1.5 text-sm text-base-text-muted leading-relaxed line-clamp-3">
              {item.descricao}
            </p>
          )}
        </div>

        <div className="space-y-1.5 text-xs sm:text-sm text-base-text-muted">
          {dataFormatada && (
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 shrink-0 mt-0.5 text-[#2B2B2B]" aria-hidden="true" />
              <span className="font-medium text-[#2B2B2B]">{dataFormatada}</span>
            </div>
          )}

          {item.endereco && (
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#2B2B2B]" aria-hidden="true" />
              <span className="break-words">{item.endereco}</span>
            </div>
          )}

          {item.preco && (
            <div className="flex items-start gap-2">
              <Tag className="w-4 h-4 shrink-0 mt-0.5 text-[#2B2B2B]" aria-hidden="true" />
              <span>{item.preco}</span>
            </div>
          )}
        </div>

        {/* Ações */}
        <div className="mt-auto pt-3 border-t border-base-border flex flex-wrap gap-2">
          {item.tipo === 'passeio' && (
            <a
              href={getWhatsappPasseioHref(item, dataFormatada)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track('click_guia', { acao: 'quero_participar', item: item.id })
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              Quero participar
            </a>
          )}

          {mapsHref && (
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track('click_guia', { acao: 'como_chegar', item: item.id })
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#E8FFF0] text-[#2B2B2B] hover:bg-[#C4FFD6] transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              Como chegar
            </a>
          )}

          {item.link_externo && (
            <a
              href={item.link_externo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                track('click_guia', { acao: 'mais_info', item: item.id })
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-base-border text-[#2B2B2B] hover:bg-black/5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              Mais informações
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
