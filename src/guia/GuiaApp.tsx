import React, { useEffect, useState } from 'react';
import { ArrowLeft, AlertCircle, CalendarX2 } from 'lucide-react';
import logoGrafite from '../assets/brand/logo-grafite.svg';
import { CATEGORIAS_GUIA, FiltroTempo, GuiaItem, WHATSAPP_NUMBER } from './types';
import { GuiaCard } from './GuiaCard';

const FILTROS_TEMPO: { id: FiltroTempo; label: string }[] = [
  { id: 'hoje', label: 'Hoje' },
  { id: 'semana', label: 'Esta semana' },
  { id: 'fimdesemana', label: 'Fim de semana' },
  { id: 'lugares', label: 'Lugares' },
];

export const GuiaApp: React.FC = () => {
  const [filtroTempo, setFiltroTempo] = useState<FiltroTempo>('todos');
  const [categoria, setCategoria] = useState<string>('');
  const [items, setItems] = useState<GuiaItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGuia() {
      setLoading(true);
      setError(false);

      const params = new URLSearchParams();
      if (filtroTempo === 'lugares') {
        params.set('tipo', 'lugar');
      } else if (filtroTempo !== 'todos') {
        params.set('periodo', filtroTempo);
      }

      if (categoria) {
        params.set('categoria', categoria);
      }

      const qs = params.toString();
      const url = qs ? `/api/guia?${qs}` : '/api/guia';

      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error('Falha ao carregar guia');
        }
        const data = (await res.json()) as { items?: GuiaItem[] };
        setItems(Array.isArray(data.items) ? data.items : []);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(true);
        setItems([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGuia();
    return () => controller.abort();
  }, [filtroTempo, categoria]);

  const toggleTempo = (id: FiltroTempo) => {
    setFiltroTempo((prev) => (prev === id ? 'todos' : id));
  };

  const toggleCategoria = (slug: string) => {
    setCategoria((prev) => (prev === slug ? '' : slug));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2B2B2B]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-base-border">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center shrink-0 transition-opacity hover:opacity-90"
            aria-label="Base Hostel - Página inicial"
          >
            <img src={logoGrafite} alt="Base Hostel" className="h-7 sm:h-8 w-auto" />
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#2B2B2B] hover:text-base-text-muted transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar ao site
          </a>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero */}
        <section className="mb-8">
          <h1 className="font-display text-2xl sm:text-4xl font-semibold text-[#2B2B2B] tracking-tight">
            O que fazer em Belém
          </h1>
          <p className="mt-2 text-sm sm:text-base text-base-text-muted max-w-2xl">
            Agenda da semana e dicas de quem vive aqui.
          </p>
        </section>

        {/* Filtros */}
        <section aria-label="Filtros da agenda" className="mb-8 space-y-3">
          {/* Chips de período / lugares */}
          <div className="flex flex-wrap gap-2">
            {FILTROS_TEMPO.map((f) => {
              const active = filtroTempo === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleTempo(f.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2B2B2B] text-[#F6FF72]'
                      : 'bg-[#E8FFF0] text-[#2B2B2B] hover:bg-[#C4FFD6]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Chips de categoria */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIAS_GUIA.map((cat) => {
              const active = categoria === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => toggleCategoria(cat.slug)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2B2B2B] text-white border-[#2B2B2B]'
                      : 'bg-white text-[#2B2B2B] border-base-border hover:border-[#2B2B2B]/40'
                  }`}
                >
                  {cat.nome}
                </button>
              );
            })}
          </div>
        </section>

        {/* Estados */}
        {loading ? (
          <div
            role="status"
            aria-live="polite"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-base-border overflow-hidden bg-white"
              >
                <div className="aspect-[16/10] bg-[#E8FFF0]" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-3/4 rounded bg-black/10" />
                  <div className="h-4 w-full rounded bg-black/5" />
                  <div className="h-4 w-2/3 rounded bg-black/5" />
                </div>
              </div>
            ))}
            <span className="sr-only">Carregando agenda...</span>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border border-base-border bg-[#E8FFF0]/50 p-8 text-center max-w-lg mx-auto"
          >
            <AlertCircle
              className="w-8 h-8 mx-auto text-[#2B2B2B] mb-3"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base font-medium text-[#2B2B2B]">
              Não foi possível carregar a agenda agora
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-base-border bg-[#E8FFF0]/60 p-8 text-center max-w-lg mx-auto">
            <CalendarX2
              className="w-8 h-8 mx-auto text-[#2B2B2B] mb-3"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base font-medium text-[#2B2B2B]">
              A agenda desta semana sai em breve. Fale com a recepção!
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Olá! Gostaria de dicas do que fazer em Belém.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold bg-[#2B2B2B] text-white hover:bg-[#F6FF72] hover:text-[#2B2B2B] transition-colors"
            >
              Falar com a recepção
            </a>
          </div>
        ) : (
          <section
            aria-label="Lista de lugares, eventos e passeios"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {items.map((item) => (
              <GuiaCard key={item.id} item={item} />
            ))}
          </section>
        )}
      </main>

      {/* Rodapé simples */}
      <footer className="border-t border-base-border bg-[#2B2B2B] text-white/80 py-6">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left">
          <p>Base Hostel Casarao Figueiredo LTDA · CNPJ 62.329.382/0001-59</p>
          <div className="flex items-center gap-4">
            <a href="/" className="hover:text-[#F6FF72] transition-colors">
              Voltar ao site
            </a>
            <a href="/privacidade.html" className="hover:text-[#F6FF72] transition-colors">
              Privacidade
            </a>
            <a href="/termos.html" className="hover:text-[#F6FF72] transition-colors">
              Termos
            </a>
            <button
              type="button"
              onClick={() => (window as any).bhOpenConsent?.()}
              className="underline hover:text-[#F6FF72] transition-colors cursor-pointer"
            >
              Preferências de cookies
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
