import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Users, 
  ArrowRight, 
  Wifi, 
  Coffee, 
  Utensils, 
  MapPin, 
  WashingMachine,
  AirVent,
  ChevronDown, 
  ChevronUp, 
  ChevronLeft,
  ChevronRight,
  MessageSquare, 
  X,
  Menu,
  Check,
  ScanFace,
  Lock,
  Laptop
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { RESPONSIVE_IMAGES } from './lib/responsiveImages';
import logoGrafite from './assets/brand/logo-grafite.svg';
import logoMenta from './assets/brand/logo-menta.svg';
import { GoogleReviewsSection } from './components/GoogleReviewsSection.js';
import { useReveal } from './hooks/useReveal';
import { MapaDicas } from './components/MapaDicas';
import { track, buildHqBedsUrl } from './lib/track';

const HERO_ROTATING_WORDS = [
  "ao lado da Praça da República",
  "a passos do Theatro da Paz",
  "no centro cultural de Belém",
  "perto de tudo em Belém"
];

// --- Assets ---
const IMAGES = RESPONSIVE_IMAGES;

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md py-3 sm:py-4 shadow-sm border-b border-base-border' 
          : 'bg-white/90 backdrop-blur-md py-4 sm:py-5 border-b border-base-border/50'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Zone 1: Brand */}
        <a 
          href="#" 
          className="flex items-center shrink-0 transition-opacity hover:opacity-90"
        >
          <img 
            src={logoGrafite} 
            alt="Base Hostel" 
            className="h-7 sm:h-9 w-auto" 
          />
        </a>

        {/* Zone 2: Navigation (Tablet / Desktop) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {['O Base', 'Acomodações', 'Experiência', 'Localização'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-xs lg:text-sm font-medium transition-colors text-base-secondary hover:text-base-text-muted"
            >
              {item}
            </a>
          ))}
          <a
            href="/o-que-fazer"
            onClick={() => track("click_guia_link", { origem: "menu" })}
            className="text-xs lg:text-sm font-medium transition-colors text-base-secondary hover:text-base-text-muted"
          >
            O que fazer
          </a>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <a 
            href={buildHqBedsUrl("https://booking.hqbeds.com.br/basehostel")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("click_reservar", { local: "header" })}
            data-track="reservar-header"
            className="hidden sm:inline-flex bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-bold transition-all shadow-md active:scale-95 whitespace-nowrap"
          >
            RESERVAR
          </a>
          <button 
            className="md:hidden p-2 rounded-lg text-base-secondary hover:bg-black/5 active:scale-95 transition-all flex items-center justify-center" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileMenuOpen ? (
              <X className="text-base-secondary" size={24} />
            ) : (
              <Menu className="text-base-secondary" size={24} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full bg-white shadow-2xl border-b border-base-border md:hidden overflow-hidden"
          >
            <div className="w-full px-6 py-6 flex flex-col gap-4">
              {['O Base', 'Acomodações', 'Experiência', 'Localização'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-base font-semibold text-base-secondary py-2 border-b border-base-border/50 hover:text-base-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a
                href="/o-que-fazer"
                className="text-base font-semibold text-base-secondary py-2 border-b border-base-border/50 hover:text-base-primary transition-colors"
                onClick={() => {
                  track("click_guia_link", { origem: "menu_mobile" });
                  setMobileMenuOpen(false);
                }}
              >
                O que fazer
              </a>
              <div className="pt-2 flex flex-col gap-3">
                <a 
                  href={buildHqBedsUrl("https://booking.hqbeds.com.br/basehostel")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track("click_reservar", { local: "menu_mobile" });
                    setMobileMenuOpen(false);
                  }}
                  data-track="reservar-menu_mobile"
                  className="bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] text-center py-3.5 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-all"
                >
                  RESERVAR AGORA (HQBEDS)
                </a>
                <a 
                  href="https://wa.me/5591985507873?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20Base%20Hostel%20em%20Bel%C3%A9m."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track("click_whatsapp", { local: "menu_mobile" });
                    setMobileMenuOpen(false);
                  }}
                  data-track="whatsapp-menu_mobile"
                  className="bg-[#25D366] hover:bg-[#20bd5a] text-white text-center py-3.5 rounded-xl font-bold text-sm shadow-md active:scale-95 transition-all"
                >
                  FALAR NO WHATSAPP
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const BookingBar = () => {
  return (
    <div className="w-full max-w-5xl mx-auto -mt-12 sm:-mt-16 md:-mt-20 relative z-30 px-4 sm:px-6">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-end border border-base-border">
        <div className="space-y-1.5 sm:space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-base-text-muted flex items-center gap-2">
            <Calendar size={13} className="text-base-secondary" /> Check-in
          </label>
          <input 
            type="date" 
            className="w-full bg-base-background border border-base-border/60 rounded-xl p-3 text-xs sm:text-sm text-base-secondary focus:ring-2 focus:ring-base-secondary focus:border-transparent outline-none transition-all" 
          />
        </div>
        <div className="space-y-1.5 sm:space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-base-text-muted flex items-center gap-2">
            <Calendar size={13} className="text-base-secondary" /> Check-out
          </label>
          <input 
            type="date" 
            className="w-full bg-base-background border border-base-border/60 rounded-xl p-3 text-xs sm:text-sm text-base-secondary focus:ring-2 focus:ring-base-secondary focus:border-transparent outline-none transition-all" 
          />
        </div>
        <div className="space-y-1.5 sm:space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-base-text-muted flex items-center gap-2">
            <Users size={13} className="text-base-secondary" /> Hóspedes
          </label>
          <select className="w-full bg-base-background border border-base-border/60 rounded-xl p-3 text-xs sm:text-sm text-base-secondary focus:ring-2 focus:ring-base-secondary focus:border-transparent outline-none transition-all">
            <option>1 Pessoa</option>
            <option>2 Pessoas</option>
            <option>3 Pessoas</option>
            <option>Grupo (4+ Pessoas)</option>
          </select>
        </div>
        <button 
          onClick={() => {
            track("click_reservar", { local: "booking_bar" });
            window.open(buildHqBedsUrl('https://booking.hqbeds.com.br/basehostel'), '_blank');
          }}
          data-track="reservar-booking_bar"
          className="w-full bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] font-bold py-3.5 sm:py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm uppercase tracking-wide active:scale-95"
        >
          Ver Disponibilidade <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

const Hero = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_ROTATING_WORDS.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center overflow-hidden w-full">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={IMAGES.hero.src} 
          srcSet={IMAGES.hero.srcSet}
          sizes="100vw"
          width={IMAGES.hero.width}
          height={IMAGES.hero.height}
          alt="Fachada do casarão histórico do Base Hostel em Belém" 
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-[center_60%] hero-bg-zoom"
        />
        <div className="absolute inset-0 bg-black/45 md:bg-black/40" />
      </div>
      
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white pt-24 sm:pt-28 md:pt-32 pb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display uppercase mb-4 sm:mb-6 tracking-normal sm:tracking-tight break-words"
        >
          Base Hostel
          <span className="block text-base sm:text-xl md:text-2xl font-sans font-semibold tracking-wide text-[#F6FF72] mt-2 sm:mt-3 normal-case">
            Hostel em Belém do Pará
          </span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm sm:text-base md:text-xl lg:text-2xl font-light mb-8 sm:mb-12 max-w-2xl mx-auto text-balance leading-relaxed px-2"
        >
          Sinta-se em casa e viva essa experiência{' '}
          <span className="inline-block relative text-left min-h-[44px] sm:min-h-0 min-w-[210px] sm:min-w-[280px] md:min-w-[340px] font-semibold text-[#F6FF72] border-b-2 border-[#F6FF72]/40 align-top sm:align-baseline">
            <AnimatePresence mode="wait">
              <motion.span
                key={HERO_ROTATING_WORDS[wordIndex]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="inline-block"
              >
                {HERO_ROTATING_WORDS[wordIndex]}
                <span className="text-white font-light">.</span>
              </motion.span>
            </AnimatePresence>
          </span>{' '}
          Um casarão amplo e acolhedor no coração de Belém.
        </motion.p>
      </div>
      
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-60 hidden sm:block">
        <ChevronDown className="text-white" size={28} />
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="o-base" className="py-20 sm:py-28 md:py-32 bg-base-background overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-6 sm:space-y-8">
            <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-1">
              O Espírito Base
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase leading-[1.15] text-balance text-base-secondary">
              Conheça o Base Hostel em Belém do Pará
            </h2>
            <div className="space-y-4 sm:space-y-6 text-sm sm:text-base text-base-text-muted leading-relaxed">
              <p>
                O Base Hostel está localizado no coração de Belém, em um casarão amplo e restaurado, pensado para oferecer o equilíbrio perfeito entre convivência, história e descanso.
              </p>
              <p>
                Oferecemos dormitórios compartilhados femininos e mistos, além de quartos privativos e familiar. Conte com ar-condicionado, Wi-Fi gratuito, café da manhã opcional (pago à parte, das 7h30 às 10h) e áreas comuns feitas para trocar experiências com viajantes do mundo todo.
              </p>
              <p>
                Para quem busca onde ficar em Belém com bom custo-benefício, estamos na Rua Gama Abreu, 138, no bairro Batista Campos — a passos do Theatro da Paz e perto do centro histórico. Recebemos turistas, mochileiros, viajantes a trabalho e pessoas que vêm à cidade para tratamento de saúde, com entrada por reconhecimento facial e estação de trabalho.
              </p>
            </div>
            <div className="flex gap-4 pt-2">
              <a 
                href="#acomodações" 
                className="text-xs sm:text-sm font-bold border-b-2 border-base-secondary pb-1 flex items-center gap-2 hover:gap-3 transition-all text-base-secondary"
              >
                Conheça nossas acomodações <ArrowRight size={14} className="text-base-secondary" />
              </a>
            </div>
          </div>
          <div className="relative w-full">
            <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl w-full">
              <img 
                src={IMAGES.patio.src} 
                srcSet={IMAGES.patio.srcSet}
                sizes="(min-width: 1024px) 50vw, 100vw"
                width={IMAGES.patio.width}
                height={IMAGES.patio.height}
                alt="Pátio interno arborizado do Base Hostel em Belém" 
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:-bottom-6 md:-left-6 bg-white p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-xl max-w-[180px] sm:max-w-[220px] border border-base-border">
              <p className="text-2xl sm:text-3xl font-display text-base-secondary mb-1">100%</p>
              <p className="text-[10px] sm:text-xs uppercase font-bold tracking-wider text-base-text-muted leading-tight">Casarão Histórico e Restaurado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RoomCard = ({ title, img, alt, features, capacity, index = 0, isRevealed = true, isReady = false }: any) => (
  <div 
    className={`group bg-white rounded-2xl sm:rounded-[2rem] overflow-hidden border border-base-border transition-all duration-500 flex flex-col justify-between w-full card-hover-elevation ${
      isReady ? 'reveal-cascade-ready' : ''
    } ${isRevealed ? 'is-revealed' : ''}`}
    style={{ '--i': index } as React.CSSProperties}
  >
    <div>
      <div className="aspect-[4/3] overflow-hidden w-full">
        <img 
          src={img.src} 
          srcSet={img.srcSet}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          width={img.width}
          height={img.height}
          alt={alt || title} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
      </div>
      <div className="p-5 sm:p-7 space-y-4 sm:space-y-6">
        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-display uppercase text-base-secondary">{title}</h3>
          <p className="text-xs text-base-text-muted flex items-center gap-1.5">
            <Users size={13} className="text-base-secondary" /> Até {capacity} pessoas
          </p>
        </div>
        <ul className="space-y-2.5">
          {features.map((f: string) => (
            <li key={f} className="text-xs sm:text-sm text-base-text-muted flex items-center gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-base-secondary shrink-0" /> {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="p-5 sm:p-7 pt-0">
      <button 
        onClick={() => {
          track("click_reservar", { local: "cards_quartos" });
          window.open(buildHqBedsUrl('https://booking.hqbeds.com.br/basehostel'), '_blank');
        }}
        data-track="reservar-cards_quartos"
        className="w-full py-3.5 sm:py-4 rounded-xl border-2 border-base-secondary font-bold text-xs uppercase tracking-widest bg-transparent text-base-secondary hover:bg-[#C4FFD6] transition-all active:scale-95"
      >
        Ver Disponibilidade
      </button>
    </div>
  </div>
);

const Accommodations = () => {
  const { ref, isRevealed, isReady } = useReveal<HTMLDivElement>({ threshold: 0.15 });

  const rooms = [
    {
      title: "Dormitório Misto",
      img: IMAGES.quartoColetivo,
      alt: "Quarto coletivo com beliches de madeira no Base Hostel",
      capacity: "8",
      features: ["Ar-condicionado", "Locker individual", "Wi-Fi Gratuito"]
    },
    {
      title: "Dormitório Feminino",
      img: IMAGES.quartoColetivo2,
      alt: "Dormitório compartilhado climatizado no Base Hostel",
      capacity: "6",
      features: ["Exclusivo para mulheres", "Ar-condicionado", "Locker individual", "Wi-Fi Gratuito"]
    },
    {
      title: "Quarto Privativo",
      img: IMAGES.quartoPrivativo,
      alt: "Quarto privativo do Base Hostel com camas de solteiro e enxoval branco",
      capacity: "2",
      features: ["Privacidade total", "Cama de Casal", "Ar-condicionado"]
    },
    {
      title: "Quarto Familiar",
      img: IMAGES.quartoFamiliar,
      alt: "Quarto familiar do Base Hostel com três camas de solteiro e armários com chave",
      capacity: "4",
      features: ["Espaço para famílias", "Ar-condicionado", "Wi-Fi Gratuito"]
    }
  ];

  return (
    <section id="acomodações" className="py-20 sm:py-28 md:py-32 overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 sm:mb-20 space-y-3 sm:space-y-4">
          <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-1">
            Onde você vai descansar
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase text-base-secondary">Acomodações e hospedagem em Belém</h2>
        </div>
        <div 
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8"
        >
          {rooms.map((room, index) => (
            <RoomCard 
              key={room.title} 
              {...room} 
              index={index}
              isRevealed={isRevealed}
              isReady={isReady}
            />
          ))}
        </div>

        {/* Faixa discreta de aviso sobre café da manhã */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <div className="w-full md:w-auto inline-flex items-start sm:items-center justify-center gap-2.5 bg-[#E8FFF0] border border-[#2B2B2B]/15 text-[#2B2B2B] rounded-2xl px-4 sm:px-6 py-3 text-xs sm:text-sm leading-relaxed text-left sm:text-center">
            <Coffee size={16} className="shrink-0 mt-0.5 sm:mt-0 text-[#2B2B2B]" aria-hidden="true" />
            <span>
              Café da manhã opcional: R$ 25 por pessoa/dia, das 7h30 às 10h. Pode ser incluído na reserva ou solicitado na recepção.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Amenities = () => {
  const { ref, isRevealed, isReady } = useReveal<HTMLDivElement>({ threshold: 0.15 });

  const list = [
    { icon: Wifi, title: "Wi-Fi Gratuito", desc: "Conexão rápida em todas as áreas" },
    { icon: Coffee, title: "Café da manhã", desc: "R$ 25 por pessoa/dia · servido das 7h30 às 10h · não incluso na diária" },
    { icon: Utensils, title: "Cozinha & Áreas Comuns", desc: "Espaço amplo em casarão restaurado" },
    { icon: MapPin, title: "Batista Campos", desc: "Coração cultural e histórico de Belém" },
    { icon: WashingMachine, title: "Lavanderia paga", desc: "Para lavar suas roupas durante a estadia" },
    { icon: AirVent, title: "Ar-condicionado", desc: "Quartos climatizados para o calor de Belém" },
    { icon: ScanFace, title: "Entrada com reconhecimento facial", desc: "Só hóspedes cadastrados entram no casarão" },
    { icon: Lock, title: "Armários com chave", desc: "Para guardar sua bagagem com tranquilidade" },
    { icon: Laptop, title: "Estação de trabalho", desc: "Mesa com tomadas para trabalhar com o notebook" },
  ];

  return (
    <section id="experiência" className="py-20 sm:py-28 md:py-32 bg-[#E8FFF0] text-[#2B2B2B] overflow-hidden w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 text-center"
        >
          {list.map((item, index) => (
            <div key={item.title} className="space-y-3 sm:space-y-4 p-4 rounded-2xl bg-white/40 sm:bg-transparent">
              <div 
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 border-2 border-dashed border-[#2B2B2B] bg-[#F6FF72] shadow-sm transition-transform duration-300 ${
                  isReady ? 'stamp-badge-ready' : '-rotate-4'
                } ${isRevealed ? 'is-stamped' : ''}`}
                style={{ '--i': index } as React.CSSProperties}
              >
                <item.icon size={28} className="text-[#2B2B2B] sm:w-8 sm:h-8" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-[#2B2B2B]">{item.title}</h4>
              <p className="text-xs sm:text-sm text-[#555555] leading-relaxed max-w-xs mx-auto">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GallerySection = () => {
  const galleryItems = [
    {
      img: IMAGES.salaDeEstar,
      title: "Sala de estar",
      alt: "Sala de estar e convivência em casarão restaurado no Base Hostel",
    },
    {
      img: IMAGES.cozinhaCompleta,
      title: "Cozinha compartilhada",
      alt: "Cozinha compartilhada do Base Hostel com fogão, bancada e mesa",
    },
    {
      img: IMAGES.quartoLuzLeitura,
      title: "Quartos",
      alt: "Beliche com luz de leitura individual no quarto do Base Hostel",
    },
    {
      img: IMAGES.estacaoTrabalho,
      title: "Estação de trabalho",
      alt: "Mesa de trabalho com tomadas e cadeiras no Base Hostel",
    },
    {
      img: IMAGES.lockers,
      title: "Guarda-volumes",
      alt: "Armários numerados de madeira para guardar malas e pertences no Base Hostel",
    },
    {
      img: IMAGES.vestiarioChuveiros,
      title: "Vestiário",
      alt: "Vestiário com boxes de chuveiro do Base Hostel",
    },
    {
      img: IMAGES.recepcao,
      title: "Recepção",
      alt: "Recepção do Base Hostel com balcão de madeira e poltronas",
    },
    {
      img: IMAGES.patioLuzes,
      title: "Pátio à noite",
      alt: "Pátio iluminado à noite com cordão de luzes no Base Hostel",
    },
  ];

  return (
    <section className="py-20 sm:py-28 md:py-32 overflow-hidden w-full bg-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3">
          <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-1">
            Nossos Espaços
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase text-base-secondary">
            Viva a experiência amazônica
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-base-text-muted font-light max-w-xl mx-auto">
            Casarão histórico restaurado com espaços integrados para descanso, convivência e cultura local.
          </p>
        </div>

        {/* Mobile hint */}
        <p className="md:hidden text-xs text-base-text-muted text-center mb-3">
          Deslize para conhecer os espaços →
        </p>

        {/* Mobile Horizontal Scroll-Snap Carousel */}
        <div
          role="region"
          aria-label="Galeria de espaços do Base Hostel"
          className="flex md:hidden overflow-x-auto snap-x snap-mandatory gap-3.5 pb-3 -mx-4 px-4 scroll-pl-4"
        >
          {galleryItems.map((item, idx) => (
            <figure
              key={item.title}
              className="snap-start shrink-0 w-[82%] sm:w-[62%] aspect-[4/3] rounded-2xl overflow-hidden shadow-md relative bg-base-background border border-base-border"
            >
              <img
                src={item.img.src}
                srcSet={item.img.srcSet}
                sizes="(min-width: 640px) 62vw, 82vw"
                width={item.img.width}
                height={item.img.height}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-4 text-white flex items-end justify-between gap-2">
                <span className="font-display uppercase text-base font-bold tracking-tight leading-snug">
                  {item.title}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-white/90 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/20 shrink-0">
                  {idx + 1} / {galleryItems.length}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Desktop Balanced 4x2 Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {galleryItems.map((item) => (
            <figure
              key={item.title}
              className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md group relative bg-base-background border border-base-border/60"
            >
              <img
                src={item.img.src}
                srcSet={item.img.srcSet}
                sizes="(min-width: 1024px) 25vw, 50vw"
                width={item.img.width}
                height={item.img.height}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="font-display uppercase text-sm lg:text-base font-bold tracking-tight">
                  {item.title}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState(0);
  const questions = [
    { 
      q: "Qual a localização do Base Hostel?", 
      a: "Estamos localizados na Rua Gama Abreu, 138 - Batista Campos, Belém - PA. Uma localização privilegiada perto do Theatro da Paz, Estação das Docas, Ver-o-Peso e Basílica de Nazaré." 
    },
    { 
      q: "O café da manhã está incluso na diária?", 
      a: "Não. O café da manhã é opcional e custa R$ 25 por pessoa/dia, servido das 7h30 às 10h. É só avisar na recepção." 
    },
    { 
      q: "O hostel tem ar-condicionado e Wi-Fi?", 
      a: "Sim! Todas as acomodações contam com ar-condicionado, Wi-Fi gratuito e áreas comuns completas." 
    },
    {
      q: "O hostel é seguro?",
      a: "Sim. A entrada no casarão é feita por reconhecimento facial, liberada só para hóspedes cadastrados, e você tem armários individuais com chave para guardar sua bagagem."
    },
    { 
      q: "Quais tipos de quartos estão disponíveis?", 
      a: "Temos dormitórios compartilhados femininos e mistos, além de quartos privativos e quartos para famílias." 
    },
    {
      q: "Qual o horário de check-in e da recepção?",
      a: "Check-in a partir das 14h e check-out até 12h. A recepção funciona das 7h às 19h; se for chegar fora desse horário, combine antes com a equipe pelo WhatsApp."
    },
    { 
      q: "Como faço para consultar valores e reservar?", 
      a: "Clique no botão 'RESERVAR' ou 'VER DISPONIBILIDADE' para ser direcionado ao nosso motor oficial de reservas HQBeds com disponibilidade e tarifas em tempo real." 
    },
    {
      q: "Onde fica o Base Hostel em Belém?",
      a: "Ficamos na Rua Gama Abreu, 138, no bairro Batista Campos, no centro de Belém – PA, em uma região arborizada e fácil de se locomover a pé ou de transporte público."
    },
    {
      q: "O Base Hostel fica perto do Theatro da Paz?",
      a: "Sim, estamos a passos do Theatro da Paz e da Praça da República, além de próximos à Estação das Docas, ao Mercado Ver-o-Peso e à Basílica de Nazaré."
    },
    {
      q: "Quais tipos de quarto o hostel oferece?",
      a: "Oferecemos dormitório misto compartilhado (até 8 pessoas), dormitório feminino (até 6 pessoas), quarto privativo (para 2 pessoas) e quarto familiar (para até 4 pessoas), todos com ar-condicionado."
    },
    {
      q: "Como faço uma reserva?",
      a: "Você pode consultar valores e disponibilidade em tempo real clicando em 'Reservar' ou 'Ver disponibilidade' para acessar nosso motor oficial HQBeds, ou falar com a equipe pelo WhatsApp (91) 98550-7873."
    },
    {
      q: "O hostel é uma boa opção para o Círio de Nazaré?",
      a: "Sim, estamos no centro de Belém, próximos à Basílica Santuário de Nazaré e aos principais pontos da cidade. Como a procura é alta nessa época, recomendamos reservar com antecedência pelo site ou pelo WhatsApp."
    }
  ];

  return (
    <section className="py-20 sm:py-28 md:py-32 bg-base-background overflow-hidden w-full">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-display uppercase text-center mb-10 sm:mb-16 text-base-secondary">Dúvidas Frequentes</h2>
        <div className="space-y-3 sm:space-y-4">
          {questions.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-base-border overflow-hidden transition-all">
              <button 
                type="button"
                aria-expanded={open === idx}
                onClick={() => setOpen(open === idx ? -1 : idx)}
                className="w-full p-4 sm:p-6 flex justify-between items-center text-left gap-4"
              >
                <span className="font-bold text-sm sm:text-base text-base-secondary">{item.q}</span>
                <span className="shrink-0 text-base-secondary">
                  {open === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
              </button>
              <AnimatePresence>
                {open === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-base-text-muted leading-relaxed"
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CONCIERGE_ENABLED = import.meta.env.VITE_CONCIERGE_ENABLED === "true";

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
  action?: {
    type: 'BOOKING' | 'WHATSAPP' | 'NONE';
    label: string;
    url?: string;
  };
}

const ConciergeChat = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', parts: [{ text: userMsg }] }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: messages }),
      });
      const data = await res.json();
      setMessages(prev => [
        ...prev, 
        { 
          role: 'model', 
          parts: [{ text: data.text || data.message || 'Olá! Como posso ajudar?' }],
          action: data.action?.type && data.action?.type !== 'NONE' ? data.action : undefined
        }
      ]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: 'Ops, tive um probleminha. Pode repetir?' }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Concierge Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed inset-x-3 bottom-20 top-auto sm:inset-x-auto sm:right-6 sm:bottom-20 w-auto sm:w-[380px] md:w-[420px] h-[480px] sm:h-[520px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-base-border flex flex-col overflow-hidden z-[110]"
          >
            <div className="bg-base-secondary p-4 sm:p-5 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F6FF72] flex items-center justify-center text-[#2B2B2B]">
                  <MessageSquare size={17} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Concierge Base</h4>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest">Online para ajudar</p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)} 
                className="text-white/70 hover:text-white p-1 rounded-lg transition-colors"
                aria-label="Fechar chat"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
              {messages.length === 0 && (
                <div className="text-center py-6 space-y-3">
                  <p className="text-xs sm:text-sm text-base-text-muted leading-relaxed">
                    Oi! 👋 Sou o concierge do Base Hostel em Belém. Posso tirar dúvidas sobre localização, acomodações e estrutura!
                  </p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm ${
                    m.role === 'user' ? 'bg-[#2B2B2B] text-white' : 'bg-base-background text-base-secondary border border-base-border/50'
                  }`}>
                    <p className="leading-relaxed whitespace-pre-wrap">{m.parts[0].text}</p>
                    
                    {/* Contextual Action Button */}
                    {m.action && m.action.url && (
                      <div className="mt-2.5 pt-2 border-t border-base-border/40">
                        <a
                          href={m.action.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all shadow-sm ${
                            m.action.type === 'WHATSAPP' 
                              ? 'bg-[#25D366] hover:bg-[#20bd5a] text-white' 
                              : 'bg-[#2B2B2B] hover:bg-[#F6FF72] text-white hover:text-[#2B2B2B]'
                          }`}
                        >
                          {m.action.label} <ArrowRight size={12} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-base-background p-3 rounded-2xl flex gap-1.5 border border-base-border/50">
                    <span className="w-1.5 h-1.5 bg-[#2B2B2B] rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-[#2B2B2B] rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-[#2B2B2B] rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 border-t border-base-border flex gap-2 bg-white shrink-0">
              <input 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && sendMessage()}
                placeholder="Dúvidas sobre o Base Hostel..." 
                className="flex-1 bg-base-background rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:ring-1 focus:ring-base-secondary outline-none text-base-secondary"
              />
              <button 
                onClick={sendMessage}
                disabled={isLoading}
                aria-label="Enviar mensagem"
                className="bg-base-secondary hover:bg-base-secondary/90 text-white p-2.5 rounded-xl disabled:opacity-50 transition-all active:scale-95 shrink-0"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Concierge Button */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        aria-label="Abrir Concierge Virtual"
        className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-[#2B2B2B] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
      >
        <MessageSquare size={22} className="sm:w-6 sm:h-6" />
      </button>
    </>
  );
};

const FloatingActions = () => {
  const whatsappUrl = "https://wa.me/5591985507873?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20Base%20Hostel%20em%20Bel%C3%A9m.";

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[100] flex flex-col items-end gap-3 max-w-[calc(100vw-2rem)]">
      {/* WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_whatsapp", { local: "flutuante" })}
        data-track="whatsapp-flutuante"
        aria-label="Falar no WhatsApp"
        className="group flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:p-4 md:px-5 md:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <svg 
          className="w-5 h-5 sm:w-6 sm:h-6 fill-current shrink-0" 
          viewBox="0 0 24 24"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.062-1.922-.449-1.571-.653-2.58-2.253-2.658-2.358-.078-.106-.633-.843-.633-1.609 0-.766.401-1.144.544-1.298.144-.155.314-.194.419-.194.105 0 .21.002.302.007.097.005.228-.037.356.27.131.314.449 1.097.488 1.177.039.08.065.174.013.279-.052.105-.078.172-.157.265-.078.093-.165.207-.235.279-.08.082-.163.171-.07.33.092.158.41 1.677 1.493 2.164.331.149.589.237.791.301.332.106.634.091.872.056.267-.04.837-.342.955-.672.118-.33.118-.612.083-.672-.035-.06-.131-.097-.275-.169z" />
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.526 3.66 1.438 5.177L2 22l4.98-1.385C8.42 21.498 10.151 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.637 0-3.153-.485-4.436-1.317l-.318-.207-2.957.822.836-2.885-.226-.339C4.015 14.945 3.5 13.518 3.5 12c0-4.687 3.813-8.5 8.5-8.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z"/>
        </svg>
        <span className="hidden md:inline font-bold text-xs tracking-wider uppercase">WhatsApp</span>
      </a>

      {/* Concierge Virtual (se habilitado) */}
      {CONCIERGE_ENABLED && <ConciergeChat />}
    </div>
  );
};

export default function App() {
  const whatsappUrl = "https://wa.me/5591985507873?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20Base%20Hostel%20em%20Bel%C3%A9m.";

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-white text-base-secondary relative">
      <Header />
      
      <main className="w-full overflow-x-hidden">
        <Hero />
        <BookingBar />
        <About />
        <Accommodations />
        <Amenities />
        
        <GallerySection />

        {/* Location Section */}
        <section id="localização" className="py-20 sm:py-28 md:py-32 bg-base-background overflow-hidden w-full">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-6 sm:p-10 md:p-14 lg:p-16 shadow-xl border border-base-border grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6 sm:space-y-8">
                <div className="space-y-2 sm:space-y-3">
                  <span className="inline-block bg-[#F6FF72] text-[#2B2B2B] text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1 rounded-full mb-1">
                    Como chegar
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-display uppercase tracking-tight text-base-secondary">Hostel no centro cultural de Belém</h2>
                </div>

                <div className="space-y-5 sm:space-y-6">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="p-3 bg-[#2B2B2B]/10 rounded-2xl text-[#2B2B2B] shrink-0">
                      <MapPin size={22} className="sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-base-secondary text-base sm:text-lg">Endereço</p>
                      <p className="text-sm sm:text-base text-base-text-muted font-medium">Rua Gama Abreu, 138 - Batista Campos</p>
                      <p className="text-xs sm:text-sm text-base-text-muted">Belém - PA</p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-base-text-muted leading-relaxed">
                    O Base Hostel está localizado no coração de Belém, em um casarão amplo e restaurado no tradicional bairro de Batista Campos. Localização perfeita para explorar a cidade a pé ou de transporte público.
                  </p>

                  <div className="space-y-2.5 pt-1">
                    <p className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-base-text-muted">Principais pontos próximos:</p>
                    <div className="flex flex-wrap gap-2">
                      {['Theatro da Paz', 'Estação das Docas', 'Mercado Ver-o-Peso', 'Basílica de Nazaré'].map((point) => (
                        <span key={point} className="text-xs font-semibold px-3 py-1.5 bg-base-background border border-base-border rounded-full text-base-secondary">
                          📍 {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Rua+Gama+Abreu,+138+-+Batista+Campos,+Bel%C3%A9m+-+PA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 sm:gap-3 bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-lg active:scale-95"
                  >
                    ABRIR NO GOOGLE MAPS <ArrowRight size={18} />
                  </a>
                </div>
              </div>

              {/* Interactive Map */}
              <div className="lg:col-span-6 aspect-[4/3] sm:aspect-[16/10] lg:aspect-square w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-inner border border-base-border min-h-[280px]">
                <iframe
                  title="Localização do Base Hostel no Google Maps"
                  src="https://maps.google.com/maps?q=Rua%20Gama%20Abreu,%20138%20-%20Batista%20Campos,%20Bel%C3%A9m%20-%20PA&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full block"
                />
              </div>
            </div>

            {/* Mapa de Dicas Locais com Pins Interativos */}
            <MapaDicas />
          </div>
        </section>

        {/* Social Proof - Google Reviews Section */}
        <GoogleReviewsSection />

        <FAQ />

        {/* Final CTA */}
        <section className="py-20 sm:py-28 md:py-32 bg-[#E8FFF0] overflow-hidden w-full text-center">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 sm:space-y-10">
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display uppercase max-w-4xl mx-auto text-[#2B2B2B]">
              Pronto para sua próxima aventura?
            </h2>
            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 justify-center items-center max-w-md sm:max-w-none mx-auto">
              <a 
                href={buildHqBedsUrl("https://booking.hqbeds.com.br/basehostel")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("click_reservar", { local: "cta_final" })}
                data-track="reservar-cta_final"
                className="w-full sm:w-auto bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:scale-105 transition-all shadow-xl active:scale-95 text-center"
              >
                RESERVAR AGORA
              </a>
              <a 
                href="#localização"
                className="w-full sm:w-auto bg-transparent border-2 border-[#2B2B2B] text-[#2B2B2B] px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-[#C4FFD6] transition-colors active:scale-95 text-center"
              >
                COMO CHEGAR
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 sm:py-20 bg-[#2B2B2B] text-white border-t border-white/10 overflow-hidden w-full">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-14 sm:mb-20">
            <div className="space-y-4 sm:space-y-6">
              <img src={logoMenta} alt="Base Hostel" className="h-8 w-auto mb-3" />
              <p className="text-xs sm:text-sm text-white/80">Sinta-se em casa no coração de Belém.</p>
              <p className="text-xs text-white/70">Casarão amplo e restaurado no coração de Belém.</p>
            </div>
            <div>
              <h5 className="font-bold text-sm uppercase tracking-wider mb-4 sm:mb-6 text-[#C4FFD6]">Menu</h5>
              <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-white/80">
                <li><a href="#o-base" className="hover:text-[#F6FF72] transition-colors">O Base</a></li>
                <li><a href="#acomodações" className="hover:text-[#F6FF72] transition-colors">Acomodações</a></li>
                <li><a href="#experiência" className="hover:text-[#F6FF72] transition-colors">Experiência</a></li>
                <li><a href="#localização" className="hover:text-[#F6FF72] transition-colors">Localização</a></li>
                <li>
                  <a
                    href="/o-que-fazer"
                    onClick={() => track("click_guia_link", { origem: "rodape" })}
                    className="hover:text-[#F6FF72] transition-colors"
                  >
                    O que fazer em Belém
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-sm uppercase tracking-wider mb-4 sm:mb-6 text-[#C4FFD6]">Políticas</h5>
              <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-white/80">
                <li><a href="/termos.html" className="hover:text-[#F6FF72] transition-colors">Check-in / Check-out</a></li>
                <li><a href="/privacidade.html" className="hover:text-[#F6FF72] transition-colors">Privacidade</a></li>
                <li><a href="/termos.html" className="hover:text-[#F6FF72] transition-colors">Termos de Uso</a></li>
                <li><a href="https://booking.hqbeds.com.br/basehostel" target="_blank" rel="noopener noreferrer" className="hover:text-[#F6FF72] transition-colors">Cancelamento via HQBeds</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-sm uppercase tracking-wider mb-4 sm:mb-6 text-[#C4FFD6]">Contato</h5>
              <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-white/80">
                <li className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#C4FFD6]/80">Endereço</span>
                  <span className="text-white/90 text-xs sm:text-sm">Rua Gama Abreu, 138 - Batista Campos, Belém - PA</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#C4FFD6]/80">WhatsApp Oficial</span>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("click_whatsapp", { local: "rodape" })}
                    data-track="whatsapp-rodape"
                    className="text-[#25D366] font-bold hover:underline inline-flex items-center gap-1.5 text-xs sm:text-sm"
                  >
                    (91) 98550-7873
                  </a>
                </li>
                <li className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#C4FFD6]/80">E-mail</span>
                  <a href="mailto:jorgeneto.j@gmail.com" className="text-white/90 hover:text-[#F6FF72] font-semibold transition-colors text-xs sm:text-sm">
                    jorgeneto.j@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 sm:pt-12 border-t border-white/10 text-[10px] sm:text-xs uppercase tracking-widest font-bold text-white/60 text-center sm:text-left">
            <div>
              <p>&copy; 2026 Base Hostel. Todos os direitos reservados.</p>
              <p className="font-normal text-[9px] sm:text-[10px] tracking-normal lowercase first-letter:uppercase text-white/60 mt-1">
                Base Hostel Casarao Figueiredo LTDA · CNPJ 62.329.382/0001-59
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={() => (window as any).bhOpenConsent?.()}
                className="underline hover:text-[#F6FF72] transition-colors cursor-pointer"
              >
                Preferências de cookies
              </button>
              <p>Rua Gama Abreu, 138 - Batista Campos, Belém - PA</p>
            </div>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}


