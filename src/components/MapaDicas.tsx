import React, { useState, useEffect, useRef } from 'react';
import { MapPin, X, Coffee, Theater, Sunset, Fish, Castle, ShoppingBag, Sparkles } from 'lucide-react';
import { track } from '../lib/track';

export interface DicaLocal {
  id: string;
  nome: string;
  tipo: string;
  texto: string;
  x: number; // Porcentagem horizontal (0-100)
  y: number; // Porcentagem vertical (0-100)
}

export const DICAS_LOCAIS: DicaLocal[] = [
  { 
    id: 'dica-1', 
    nome: "Theatro da Paz", 
    tipo: "Patrimônio & Arte", 
    texto: "Teatro municipal centenário, ideal para fazer a visita guiada de dia ou assistir a concertos e grandes produções à noite.", 
    x: 72, 
    y: 44 
  },
  { 
    id: 'dica-2', 
    nome: "Café Tiquin", 
    tipo: "Cafeteria & Aconchego", 
    texto: "Um ambiente muito elogiado, perfeito para um café da tarde de qualidade logo depois de bater perna pelo centro.", 
    x: 50, 
    y: 26 
  },
  { 
    id: 'dica-3', 
    nome: "Estação das Docas", 
    tipo: "Lazer & Beira-Rio", 
    texto: "Antigos armazéns portuários revitalizados, cheios de bares e lojas, sendo o melhor lugar para ver o pôr do sol na baía.", 
    x: 18, 
    y: 18 
  },
  { 
    id: 'dica-4', 
    nome: "Mercado Ver-o-Peso", 
    tipo: "Mercado & Cultura", 
    texto: "A alma de Belém ao ar livre; parada obrigatória para comer peixe frito com o verdadeiro açaí e conhecer as barracas de ervas.", 
    x: 15, 
    y: 38 
  },
  { 
    id: 'dica-5', 
    nome: "Complexo Feliz Lusitânia", 
    tipo: "História & Patrimônio", 
    texto: "O berço de Belém, reunindo forte com canhões, muretas de pedra e museus em uma área muito agradável ao ar livre.", 
    x: 13, 
    y: 62 
  },
  { 
    id: 'dica-6', 
    nome: "Shopping Pátio Belém", 
    tipo: "Conveniência & Serviços", 
    texto: "A poucos minutos a pé para resolver qualquer necessidade do dia a dia, de câmbio e farmácia a praça de alimentação.", 
    x: 52, 
    y: 76 
  },
];

const HOSTEL_PIN = {
  id: 'pin-hostel',
  nome: "Base Hostel",
  tipo: "Sua Base",
  texto: "Rua Gama Abreu, 138 — seu ponto de partida para explorar Belém.",
  x: 62,
  y: 55,
};

function getDicaIcon(tipo: string) {
  switch (tipo.toLowerCase()) {
    case 'patrimônio & arte':
      return <Theater size={14} />;
    case 'cafeteria & aconchego':
      return <Coffee size={14} />;
    case 'lazer & beira-rio':
      return <Sunset size={14} />;
    case 'mercado & cultura':
      return <Fish size={14} />;
    case 'história & patrimônio':
      return <Castle size={14} />;
    case 'conveniência & serviços':
      return <ShoppingBag size={14} />;
    default:
      return <Sparkles size={14} />;
  }
}

export const MapaDicas: React.FC = () => {
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  const allPins = [HOSTEL_PIN, ...DICAS_LOCAIS];
  const activePin = allPins.find((p) => p.id === activePinId);

  // Medição da largura real do container para posicionamento em pixels sem corte
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Fechar ao pressionar ESC e ao clicar fora
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePinId(null);
      }
    };

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActivePinId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Cálculo de posicionamento do balão em pixels limitando margens a no mínimo 12px
  const getBalloonStyles = (pin: typeof HOSTEL_PIN | DicaLocal) => {
    const width = containerWidth || 343;
    const balloonWidth = Math.min(260, Math.max(width - 24, 200));
    const pinPixelX = (pin.x / 100) * width;
    
    // Se o pin estiver na borda esquerda (< 25%), o balão abre direcionado para a direita
    let targetLeft: number;
    if (pin.x < 25) {
      targetLeft = Math.max(12, pinPixelX - 8);
    } else {
      targetLeft = pinPixelX - balloonWidth / 2;
    }

    const minLeft = 12;
    const maxLeft = Math.max(minLeft, width - balloonWidth - 12);
    const clampedLeft = Math.max(minLeft, Math.min(targetLeft, maxLeft));

    // Se o pin estiver no topo (y < 48), o balão abre para baixo; caso contrário, abre para cima
    const isTop = pin.y < 48;

    return {
      left: `${clampedLeft}px`,
      width: `${balloonWidth}px`,
      ...(isTop
        ? { top: `calc(${pin.y}% + 22px)` }
        : { bottom: `calc(${100 - pin.y}% + 22px)` }),
    };
  };

  return (
    <div className="w-full mt-10 sm:mt-14">
      {/* Header do Mapa de Dicas */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 sm:mb-6 gap-2">
        <div>
          <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-2">
            Guia do Bairro
          </span>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-display uppercase tracking-tight text-base-secondary">
            O que fazer em Belém do Pará
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-base-text-muted">
          Toque nos pins para explorar recomendações ao redor do Base.
        </p>
      </div>

      {/* Container Ilustrado do Mapa */}
      <div 
        ref={containerRef}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[2/1] rounded-2xl sm:rounded-3xl overflow-hidden border border-base-border bg-[#F5F6F8] shadow-md select-none"
      >
        {/* SVG Estilizado de Ruas e Quarteirões com Baía a Oeste/Noroeste */}
        <svg
          className="absolute inset-0 w-full h-full object-cover"
          viewBox="0 0 1000 500"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Fundo urbano geral */}
          <rect width="1000" height="500" fill="#F8F9FA" />

          {/* Baía do Guajará a Oeste (Orla) */}
          <path
            d="M 0 0 L 150 0 Q 110 180 80 340 T 0 500 Z"
            fill="#A8A1FF"
            fillOpacity="0.25"
          />
          <text 
            x="35" 
            y="260" 
            fill="#6B63B5" 
            fontSize="12" 
            fontWeight="bold" 
            letterSpacing="3" 
            transform="rotate(-90 35 260)"
            textAnchor="middle"
          >
            BAÍA DO GUAJARÁ (ORLA)
          </text>

          {/* Quadras urbanas distribuídas cobrindo todo o mapa */}
          {/* Setor Norte */}
          <rect x="180" y="30" width="160" height="90" rx="14" fill="#F1F3F5" />
          <rect x="370" y="30" width="160" height="80" rx="14" fill="#F1F3F5" />
          <rect x="560" y="30" width="180" height="90" rx="14" fill="#F1F3F5" />
          <rect x="770" y="30" width="200" height="90" rx="14" fill="#F1F3F5" />

          {/* Setor Centro / Leste com área verde ao lado do Theatro da Paz */}
          <rect x="440" y="140" width="180" height="95" rx="14" fill="#F1F3F5" />
          <rect x="680" y="145" width="160" height="95" rx="14" fill="#F1F3F5" />
          <rect x="860" y="145" width="115" height="95" rx="14" fill="#F1F3F5" />

          {/* Setor Sul / Sudeste cobrindo o quadrante inferior */}
          <rect x="140" y="310" width="180" height="150" rx="14" fill="#F1F3F5" />
          <rect x="350" y="310" width="140" height="150" rx="14" fill="#F1F3F5" />
          <rect x="560" y="310" width="190" height="150" rx="14" fill="#F1F3F5" />
          <rect x="780" y="310" width="190" height="150" rx="14" fill="#F1F3F5" />

          {/* Avenida Presidente Vargas (liga o hostel e praça até a Estação das Docas) */}
          <line x1="180" y1="90" x2="560" y2="275" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" />
          <line x1="180" y1="90" x2="560" y2="275" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="6 6" />

          {/* RUA GAMA ABREU (linha exatamente em y = 275 / 55% onde o Base Hostel repousa) */}
          <line x1="120" y1="275" x2="1000" y2="275" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
          <line x1="120" y1="275" x2="1000" y2="275" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="6 6" />

          {/* Travessa Padre Eutíquio (via vertical saindo de Gama Abreu para o Sul em x = 520) */}
          <line x1="520" y1="275" x2="520" y2="500" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" />
          <line x1="520" y1="275" x2="520" y2="500" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="6 6" />

          {/* Ruas Verticais de apoio */}
          <line x1="350" y1="0" x2="350" y2="500" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" />
          <line x1="350" y1="0" x2="350" y2="500" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="6 6" />

          <line x1="750" y1="0" x2="750" y2="500" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
          <line x1="750" y1="0" x2="750" y2="500" stroke="#D1D5DB" strokeWidth="1" strokeDasharray="6 6" />

          {/* Rótulo AV. PRESIDENTE VARGAS (visível, desobstruído e sem pin sobreposto) */}
          <text 
            x="340" 
            y="155" 
            fill="#71717A" 
            fontSize="10" 
            fontWeight="bold" 
            letterSpacing="1" 
            transform="rotate(26 340 155)" 
            textAnchor="middle"
          >
            AV. PRESIDENTE VARGAS
          </text>

          {/* Rótulo TV. PADRE EUTÍQUIO (visível no segmento entre Gama Abreu e o Pátio Belém) */}
          <text 
            x="508" 
            y="320" 
            fill="#71717A" 
            fontSize="8.5" 
            fontWeight="bold" 
            letterSpacing="1" 
            transform="rotate(-90 508 320)" 
            textAnchor="middle"
          >
            TV. PADRE EUTÍQUIO
          </text>

          {/* Rótulo RUA GAMA ABREU (visível no trecho leste da mesma rua, sem sobrepor pins) */}
          <text 
            x="850" 
            y="267" 
            fill="#71717A" 
            fontSize="10" 
            fontWeight="bold" 
            letterSpacing="2" 
            textAnchor="middle"
          >
            RUA GAMA ABREU
          </text>
        </svg>

        {/* Camada Interativa de Pins */}
        <div className="absolute inset-0">
          {/* 1. Pin do Base Hostel (Exatamente sobre a Rua Gama Abreu em x: 62, y: 55) */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            style={{ left: `${HOSTEL_PIN.x}%`, top: `${HOSTEL_PIN.y}%` }}
          >
            {/* Anel Pulsante Suave (2s infinite) */}
            <span
              className="absolute inset-0 -m-2 rounded-full bg-[#F6FF72]/40 pin-pulse-ring pointer-events-none"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setActivePinId(activePinId === HOSTEL_PIN.id ? null : HOSTEL_PIN.id)}
              aria-label={`Ver detalhes de ${HOSTEL_PIN.nome}`}
              aria-expanded={activePinId === HOSTEL_PIN.id}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#2B2B2B] font-bold text-xs shadow-lg transition-all active:scale-95 cursor-pointer bg-[#F6FF72] ${
                activePinId === HOSTEL_PIN.id
                  ? 'ring-4 ring-[#F6FF72]/60 scale-105'
                  : 'hover:scale-105 hover:ring-2 hover:ring-[#F6FF72]/40'
              }`}
            >
              <MapPin size={14} className="fill-[#2B2B2B] text-[#2B2B2B]" />
              <span className="tracking-tight whitespace-nowrap">Base Hostel</span>
            </button>
          </div>

          {/* 2. Pins de Dicas Locais */}
          {DICAS_LOCAIS.map((dica) => {
            const isSelected = activePinId === dica.id;
            return (
              <div
                key={dica.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                style={{ left: `${dica.x}%`, top: `${dica.y}%` }}
              >
                {/* Anel Pulsante Suave Lilás */}
                <span
                  className="absolute inset-0 -m-1.5 rounded-full bg-[#A8A1FF]/40 pin-pulse-ring pointer-events-none"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setActivePinId(isSelected ? null : dica.id)}
                  aria-label={`Ver dica: ${dica.nome} (${dica.tipo})`}
                  aria-expanded={isSelected}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-white shadow-md transition-all active:scale-95 cursor-pointer bg-[#2B2B2B] ${
                    isSelected
                      ? 'ring-4 ring-[#A8A1FF] scale-110 z-30'
                      : 'hover:bg-[#2B2B2B] hover:ring-2 hover:ring-[#A8A1FF]/60 hover:scale-110'
                  }`}
                >
                  {getDicaIcon(dica.tipo)}
                </button>
              </div>
            );
          })}

          {/* Balão de Informação com Posicionamento Seguro e Responsivo */}
          {activePin && (
            <div
              role="dialog"
              aria-modal="false"
              aria-label={activePin.nome}
              className="absolute z-40 bg-white rounded-2xl p-3.5 sm:p-4 shadow-2xl border border-base-border text-left transition-all"
              style={getBalloonStyles(activePin)}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-[#F6FF72] text-[#2B2B2B] shrink-0">
                  {activePin.tipo}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePinId(null)}
                  aria-label="Fechar balão de dica"
                  className="p-1 rounded-md text-[#555555] hover:text-[#2B2B2B] hover:bg-[#F1F3F5] active:scale-95 transition-all"
                >
                  <X size={14} />
                </button>
              </div>

              <h4 className="text-sm font-bold text-[#2B2B2B] leading-snug break-words">
                {activePin.nome}
              </h4>
              <p className="text-xs text-[#555555] mt-1 leading-relaxed break-words">
                {activePin.texto}
              </p>
            </div>
          )}
        </div>

        {/* Legenda discreta no canto do mapa */}
        <div className="absolute bottom-2.5 right-3 z-10 pointer-events-none bg-white/80 backdrop-blur-xs px-2.5 py-1 rounded-md text-[9px] sm:text-[10px] text-base-text-muted border border-base-border/40 shadow-xs">
          Mapa ilustrativo — distâncias aproximadas
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <a
          href="/o-que-fazer"
          onClick={() => track("click_guia_link", { origem: "mapa" })}
          className="inline-flex items-center justify-center px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-base-border bg-[#E8FFF0] text-[#2B2B2B] hover:bg-[#C4FFD6] transition-colors"
        >
          Ver a agenda da semana
        </a>
      </div>
    </div>
  );
};
