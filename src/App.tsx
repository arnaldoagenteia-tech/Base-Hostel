import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Users, 
  ArrowRight, 
  Wifi, 
  Coffee, 
  Utensils, 
  MapPin, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  X,
  Menu,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import heroImg from './assets/images/hero_base_hostel_lobby_1790442673710.jpg';
import dormImg from './assets/images/shared_dorm_room_1790442683965.jpg';
import privateImg from './assets/images/private_room_hostel_1790442693541.jpg';
import kitchenImg from './assets/images/social_kitchen_area_1790442703990.jpg';
import { GoogleReviewsSection } from './components/GoogleReviewsSection.js';

// --- Assets ---
const IMAGES = {
  hero: heroImg,
  dorm: dormImg,
  private: privateImg,
  kitchen: kitchenImg,
};

// --- Components ---

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-base-border' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Zone 1: Brand */}
        <a href="#" className={`text-2xl font-display uppercase tracking-tighter ${isScrolled ? 'text-base-secondary' : 'text-white'}`}>
          Base Hostel
        </a>

        {/* Zone 2: Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {['O Base', 'Acomodações', 'Experiência', 'Localização'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className={`text-sm font-medium transition-colors hover:opacity-70 ${isScrolled ? 'text-base-secondary' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-4">
          <a 
            href="https://booking.hqbeds.com.br/basehostel"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-base-primary hover:bg-base-primary-hover text-white px-6 py-2 rounded-full text-xs font-bold transition-all"
          >
            RESERVAR
          </a>
          <button 
            className="md:hidden p-2" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className={isScrolled ? 'text-base-secondary' : 'text-white'} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full bg-white shadow-xl p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-8">
              <span className="text-xl font-display uppercase text-base-secondary">Base Hostel</span>
              <button onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex flex-col gap-6">
              {['O Base', 'Acomodações', 'Experiência', 'Localização'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  className="text-lg font-medium text-base-secondary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="https://booking.hqbeds.com.br/basehostel"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-base-primary text-white text-center py-4 rounded-xl font-bold"
              >
                RESERVAR AGORA
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const BookingBar = () => {
  return (
    <div className="w-full max-w-5xl mx-auto -mt-16 relative z-30 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end border border-base-border">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-base-text-muted flex items-center gap-2">
            <Calendar size={12} /> Check-in
          </label>
          <input type="date" className="w-full bg-base-background border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-base-primary outline-none" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-base-text-muted flex items-center gap-2">
            <Calendar size={12} /> Check-out
          </label>
          <input type="date" className="w-full bg-base-background border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-base-primary outline-none" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest font-bold text-base-text-muted flex items-center gap-2">
            <Users size={12} /> Hóspedes
          </label>
          <select className="w-full bg-base-background border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-base-primary outline-none appearance-none">
            <option>1 Pessoa</option>
            <option>2 Pessoas</option>
            <option>3 Pessoas</option>
            <option>Grupo (4+)</option>
          </select>
        </div>
        <button 
          onClick={() => window.open('https://booking.hqbeds.com.br/basehostel', '_blank')}
          className="bg-base-primary hover:bg-base-primary-hover text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-base-primary/20 flex items-center justify-center gap-2 text-sm uppercase tracking-wide"
        >
          Ver Disponibilidade <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.hero} 
          alt="Base Hostel Lobby" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="container mx-auto px-6 relative z-10 text-center text-white pt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-display uppercase mb-6 tracking-tighter"
        >
          Base Hostel
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl md:text-2xl font-light mb-12 max-w-2xl mx-auto text-balance leading-relaxed"
        >
          Sinta-se em casa, viva como um local. Um casarão amplo e acolhedor no coração de Belém.
        </motion.p>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <ChevronDown className="text-white" size={32} />
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="o-base" className="py-32 bg-base-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-base-primary">O Espírito Base</span>
            <h2 className="text-4xl md:text-5xl font-display uppercase leading-[1.1] text-balance">
              Mais que uma cama, um ponto de encontro em Belém.
            </h2>
            <div className="space-y-6 text-base-text-muted leading-relaxed">
              <p>
                O Base Hostel está localizado no coração de Belém, em um casarão amplo e restaurado, pensado para oferecer o equilíbrio perfeito entre convivência, história e descanso.
              </p>
              <p>
                Oferecemos dormitórios compartilhados femininos e mistos, além de quartos privativos e familiar. Conte com ar-condicionado, Wi-Fi gratuito, café da manhã delicioso e áreas comuns feitas para trocar experiências com viajantes do mundo todo.
              </p>
            </div>
            <div className="flex gap-4">
              <a href="#acomodações" className="text-sm font-bold border-b-2 border-base-primary pb-1 flex items-center gap-2 hover:gap-3 transition-all">
                Conheça nossas acomodações <ArrowRight size={14} />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img src={IMAGES.kitchen} alt="Social Area" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl hidden md:block max-w-[220px] border border-base-border">
              <p className="text-3xl font-display text-base-primary mb-1">100%</p>
              <p className="text-xs uppercase font-bold tracking-wider text-base-text-muted leading-tight">Casarão Histórico e Restaurado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RoomCard = ({ title, img, features, capacity }: any) => (
  <div className="group bg-white rounded-[2rem] overflow-hidden border border-base-border hover:shadow-2xl transition-all duration-500 flex flex-col justify-between">
    <div>
      <div className="aspect-[4/3] overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-8 space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-display uppercase">{title}</h3>
          <p className="text-xs text-base-text-muted flex items-center gap-2">
            <Users size={12} /> Até {capacity} pessoas
          </p>
        </div>
        <ul className="space-y-3">
          {features.map((f: string) => (
            <li key={f} className="text-sm text-base-text-muted flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-base-primary/30" /> {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="p-8 pt-0">
      <button 
        onClick={() => window.open('https://booking.hqbeds.com.br/basehostel', '_blank')}
        className="w-full py-4 rounded-xl border border-base-border font-bold text-xs uppercase tracking-widest hover:bg-base-secondary hover:text-white transition-all"
      >
        Ver Disponibilidade
      </button>
    </div>
  </div>
);

const Accommodations = () => {
  const rooms = [
    {
      title: "Dormitório Misto",
      img: IMAGES.dorm,
      capacity: "8",
      features: ["Ar-condicionado", "Locker individual", "Wi-Fi Gratuito", "Café da Manhã"]
    },
    {
      title: "Dormitório Feminino",
      img: IMAGES.dorm,
      capacity: "6",
      features: ["Exclusivo para mulheres", "Ar-condicionado", "Locker individual", "Wi-Fi Gratuito"]
    },
    {
      title: "Quarto Privativo",
      img: IMAGES.private,
      capacity: "2",
      features: ["Privacidade total", "Cama de Casal", "Ar-condicionado", "Café da Manhã"]
    },
    {
      title: "Quarto Familiar",
      img: IMAGES.private,
      capacity: "4",
      features: ["Espaço para famílias", "Ar-condicionado", "Wi-Fi Gratuito", "Café da Manhã"]
    }
  ];

  return (
    <section id="acomodações" className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-base-primary">Onde você vai descansar</span>
          <h2 className="text-5xl font-display uppercase">Escolha sua Base</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {rooms.map(room => <RoomCard key={room.title} {...room} />)}
        </div>
      </div>
    </section>
  );
};

const Amenities = () => {
  const list = [
    { icon: Wifi, title: "Wi-Fi Gratuito", desc: "Conexão rápida em todas as áreas" },
    { icon: Coffee, title: "Café da Manhã", desc: "Incluso para começar bem o dia" },
    { icon: Utensils, title: "Cozinha & Áreas Comuns", desc: "Espaço amplo em casarão restaurado" },
    { icon: MapPin, title: "Batista Campos", desc: "Coração cultural e histórico de Belém" },
  ];

  return (
    <section className="py-32 bg-base-secondary text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          {list.map(item => (
            <div key={item.title} className="space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <item.icon size={32} className="text-base-primary" />
              </div>
              <h4 className="text-lg font-bold">{item.title}</h4>
              <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
            </div>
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
      q: "O hostel oferece café da manhã e ar-condicionado?", 
      a: "Sim! Oferecemos café da manhã, ar-condicionado em todas as acomodações, Wi-Fi gratuito e áreas comuns completas." 
    },
    { 
      q: "Quais tipos de quartos estão disponíveis?", 
      a: "Temos dormitórios compartilhados femininos e mistos, além de quartos privativos e quartos para famílias." 
    },
    { 
      q: "Como faço para consultar valores e reservar?", 
      a: "Clique no botão 'RESERVAR' ou 'VER DISPONIBILIDADE' para ser direcionado ao nosso motor oficial de reservas HQBeds com disponibilidade e tarifas em tempo real." 
    }
  ];

  return (
    <section className="py-32 bg-base-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl font-display uppercase text-center mb-16">Dúvidas Frequentes</h2>
        <div className="space-y-4">
          {questions.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-base-border overflow-hidden">
              <button 
                onClick={() => setOpen(open === idx ? -1 : idx)}
                className="w-full p-6 flex justify-between items-center text-left"
              >
                <span className="font-bold text-base-secondary">{item.q}</span>
                {open === idx ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              <AnimatePresence>
                {open === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 text-sm text-base-text-muted leading-relaxed"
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

interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
  action?: {
    type: 'BOOKING' | 'WHATSAPP' | 'NONE';
    label: string;
    url?: string;
  };
}

const FloatingActions = () => {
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

  const whatsappUrl = "https://wa.me/5591985507873?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20Base%20Hostel%20em%20Bel%C3%A9m.";

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {/* Concierge Modal */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl border border-base-border flex flex-col overflow-hidden"
          >
            <div className="bg-base-secondary p-6 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-base-primary flex items-center justify-center text-white">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Concierge Base</h4>
                  <p className="text-white/60 text-[10px] uppercase tracking-widest">Online para ajudar</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/60 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-8 space-y-4">
                  <p className="text-sm text-base-text-muted">Oi! 👋 Sou o concierge do Base Hostel em Belém. Posso tirar dúvidas sobre localização, acomodações e estrutura!</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                    m.role === 'user' ? 'bg-base-primary text-white' : 'bg-base-background text-base-secondary border border-base-border/50'
                  }`}>
                    <p className="leading-relaxed whitespace-pre-wrap">{m.parts[0].text}</p>
                    
                    {/* Contextual Action Button */}
                    {m.action && m.action.url && (
                      <div className="mt-3 pt-2 border-t border-base-border/40">
                        <a
                          href={m.action.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm ${
                            m.action.type === 'WHATSAPP' 
                              ? 'bg-[#25D366] hover:bg-[#20bd5a] text-white' 
                              : 'bg-base-primary hover:bg-base-primary-hover text-white'
                          }`}
                        >
                          {m.action.label} <ArrowRight size={13} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-base-background p-4 rounded-2xl flex gap-1">
                    <span className="w-1.5 h-1.5 bg-base-primary rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-base-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-base-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-base-border flex gap-2">
              <input 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && sendMessage()}
                placeholder="Dúvidas sobre o Base Hostel em Belém..." 
                className="flex-1 bg-base-background rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-base-primary outline-none"
              />
              <button 
                onClick={sendMessage}
                disabled={isLoading}
                className="bg-base-secondary text-white p-3 rounded-xl disabled:opacity-50"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="group flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 md:px-5 md:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <svg 
          className="w-6 h-6 fill-current" 
          viewBox="0 0 24 24"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.062-1.922-.449-1.571-.653-2.58-2.253-2.658-2.358-.078-.106-.633-.843-.633-1.609 0-.766.401-1.144.544-1.298.144-.155.314-.194.419-.194.105 0 .21.002.302.007.097.005.228-.037.356.27.131.314.449 1.097.488 1.177.039.08.065.174.013.279-.052.105-.078.172-.157.265-.078.093-.165.207-.235.279-.08.082-.163.171-.07.33.092.158.41 1.677 1.493 2.164.331.149.589.237.791.301.332.106.634.091.872.056.267-.04.837-.342.955-.672.118-.33.118-.612.083-.672-.035-.06-.131-.097-.275-.169z" />
          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.526 3.66 1.438 5.177L2 22l4.98-1.385C8.42 21.498 10.151 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.637 0-3.153-.485-4.436-1.317l-.318-.207-2.957.822.836-2.885-.226-.339C4.015 14.945 3.5 13.518 3.5 12c0-4.687 3.813-8.5 8.5-8.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z"/>
        </svg>
        <span className="hidden md:inline font-bold text-xs tracking-wider uppercase">WhatsApp</span>
      </a>

      {/* Concierge Button */}
      <button 
        onClick={() => setIsChatOpen(!isChatOpen)}
        aria-label="Abrir Concierge Virtual"
        className="w-14 h-14 md:w-16 md:h-16 bg-base-secondary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
      >
        <MessageSquare size={26} />
      </button>
    </div>
  );
};

export default function App() {
  const whatsappUrl = "https://wa.me/5591985507873?text=Ol%C3%A1!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20Base%20Hostel%20em%20Bel%C3%A9m.";

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <Hero />
        <BookingBar />
        <About />
        <Accommodations />
        <Amenities />
        
        {/* Gallery Preview */}
        <section className="py-32">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
              <div className="md:col-span-2 md:row-span-2 rounded-[2rem] overflow-hidden">
                <img src={IMAGES.hero} className="w-full h-full object-cover" />
              </div>
              <div className="rounded-[2rem] overflow-hidden">
                <img src={IMAGES.kitchen} className="w-full h-full object-cover" />
              </div>
              <div className="rounded-[2rem] overflow-hidden">
                <img src={IMAGES.dorm} className="w-full h-full object-cover" />
              </div>
              <div className="md:col-span-2 rounded-[2rem] overflow-hidden">
                <img src={IMAGES.private} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="localização" className="py-32 bg-base-background">
          <div className="container mx-auto px-6">
            <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-base-border grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-8">
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-[0.3em] font-bold text-base-primary">Como chegar</span>
                  <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight">Perto de Tudo.</h2>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-base-primary/10 rounded-2xl text-base-primary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-base-secondary text-lg">Endereço</p>
                      <p className="text-base-text-muted font-medium">Rua Gama Abreu, 138 - Batista Campos</p>
                      <p className="text-sm text-base-text-muted">Belém - PA</p>
                    </div>
                  </div>

                  <p className="text-sm text-base-text-muted leading-relaxed">
                    O Base Hostel está localizado no coração de Belém, em um casarão amplo e restaurado no tradicional bairro de Batista Campos. Localização perfeita para explorar a cidade a pé ou de transporte público.
                  </p>

                  <div className="space-y-3 pt-2">
                    <p className="text-xs uppercase font-bold tracking-widest text-base-text-muted">Principais pontos próximos:</p>
                    <div className="flex flex-wrap gap-2">
                      {['Theatro da Paz', 'Estação das Docas', 'Mercado Ver-o-Peso', 'Basílica de Nazaré'].map((point) => (
                        <span key={point} className="text-xs font-semibold px-3 py-1.5 bg-base-background border border-base-border rounded-full text-base-secondary">
                          📍 {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Rua+Gama+Abreu,+138+-+Batista+Campos,+Bel%C3%A9m+-+PA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-base-secondary hover:bg-base-secondary/90 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-base-secondary/20"
                >
                  ABRIR NO GOOGLE MAPS <ArrowRight size={20} />
                </a>
              </div>

              {/* Interactive Map */}
              <div className="lg:col-span-6 aspect-[4/3] lg:aspect-square w-full rounded-3xl overflow-hidden shadow-inner border border-base-border">
                <iframe
                  title="Localização do Base Hostel no Google Maps"
                  src="https://maps.google.com/maps?q=Rua%20Gama%20Abreu,%20138%20-%20Batista%20Campos,%20Bel%C3%A9m%20-%20PA&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof - Google Reviews Section */}
        <GoogleReviewsSection />

        <FAQ />

        {/* Final CTA */}
        <section className="py-32">
          <div className="container mx-auto px-6 text-center space-y-10">
            <h2 className="text-5xl md:text-7xl font-display uppercase max-w-4xl mx-auto">Pronto para sua próxima aventura?</h2>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a 
                href="https://booking.hqbeds.com.br/basehostel"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-base-primary text-white px-12 py-6 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-xl shadow-base-primary/30"
              >
                RESERVAR AGORA
              </a>
              <a 
                href="#localização"
                className="bg-white border border-base-border px-12 py-6 rounded-full font-bold text-xl hover:bg-base-background transition-colors"
              >
                COMO CHEGAR
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 bg-base-background border-t border-base-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <span className="text-2xl font-display uppercase">Base Hostel</span>
              <p className="text-sm text-base-text-muted">Viva como um local, sinta-se em casa.</p>
              <p className="text-xs text-base-text-muted">Casarão amplo e restaurado no coração de Belém.</p>
            </div>
            <div>
              <h5 className="font-bold mb-6">Menu</h5>
              <ul className="space-y-4 text-sm text-base-text-muted">
                <li><a href="#o-base" className="hover:text-base-primary transition-colors">O Base</a></li>
                <li><a href="#acomodações" className="hover:text-base-primary transition-colors">Acomodações</a></li>
                <li><a href="#experiência" className="hover:text-base-primary transition-colors">Experiência</a></li>
                <li><a href="#localização" className="hover:text-base-primary transition-colors">Localização</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6">Políticas</h5>
              <ul className="space-y-4 text-sm text-base-text-muted">
                <li>Check-in / Check-out</li>
                <li>Privacidade</li>
                <li>Termos de Uso</li>
                <li>Cancelamento via HQBeds</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6">Contato</h5>
              <ul className="space-y-4 text-sm text-base-text-muted">
                <li className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-base-text-muted">Endereço</span>
                  <span className="text-base-secondary">Rua Gama Abreu, 138 - Batista Campos, Belém - PA</span>
                </li>
                <li className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-base-text-muted">WhatsApp Oficial</span>
                  <a 
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] font-bold hover:underline inline-flex items-center gap-1.5"
                  >
                    (91) 98550-7873
                  </a>
                </li>
                <li className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-base-text-muted">E-mail</span>
                  <a href="mailto:jorgeneto.j@gmail.com" className="text-base-primary font-semibold hover:underline">
                    jorgeneto.j@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-base-border text-[10px] uppercase tracking-widest font-bold text-base-text-muted">
            <p>&copy; 2026 Base Hostel. Todos os direitos reservados.</p>
            <p>Rua Gama Abreu, 138 - Batista Campos, Belém - PA</p>
          </div>
        </div>
      </footer>

      <FloatingActions />
    </div>
  );
}


