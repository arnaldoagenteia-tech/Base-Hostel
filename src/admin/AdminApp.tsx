import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Plus,
  ExternalLink,
  LogOut,
  Search,
  Pencil,
  Archive,
  Trash2,
  Eye,
  EyeOff,
  FolderTree,
  AlertCircle,
} from 'lucide-react';
import logoGrafite from '../assets/brand/logo-grafite.svg';
import type { AdminCategoria, AdminItem, ItemStatus, ItemTipo } from './types';
import { apiFetch, SessionExpiredError } from './api';
import { formatDataBelem, isItemPast } from './dateUtils';
import { ItemForm } from './ItemForm';
import { CategoriasView } from './CategoriasView';

type Screen = 'lista' | 'form' | 'categorias';

const TIPO_LABEL: Record<ItemTipo, string> = {
  lugar: 'Lugar',
  evento: 'Evento',
  passeio: 'Passeio',
};

export const AdminApp: React.FC = () => {
  const [email, setEmail] = useState<string | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [screen, setScreen] = useState<Screen>('lista');
  const [editingItem, setEditingItem] = useState<AdminItem | null>(null);

  const [itens, setItens] = useState<AdminItem[]>([]);
  const [categorias, setCategorias] = useState<AdminCategoria[]>([]);

  const [tabStatus, setTabStatus] = useState<ItemStatus>('publicado');
  const [filtroTipo, setFiltroTipo] = useState<ItemTipo | 'todos'>('todos');
  const [busca, setBusca] = useState('');
  const [actionBusyId, setActionBusyId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminItem | null>(null);

  const handleSessionExpired = useCallback(() => {
    setSessionExpired(true);
  }, []);

  const loadCategorias = useCallback(async () => {
    const res = await apiFetch<{ categorias: AdminCategoria[] }>('/api/admin/categorias');
    setCategorias(res.categorias ?? []);
  }, []);

  const loadItens = useCallback(async () => {
    const res = await apiFetch<{ itens: AdminItem[] }>('/api/admin/itens');
    setItens(res.itens ?? []);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const me = await apiFetch<{ email: string }>('/api/admin/me');
      setEmail(me.email);
      await Promise.all([loadCategorias(), loadItens()]);
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        setSessionExpired(true);
        return;
      }
      setError(err instanceof Error ? err.message : 'Erro ao carregar o painel.');
    } finally {
      setLoading(false);
    }
  }, [loadCategorias, loadItens]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const catMap = useMemo(() => {
    const map = new Map<number, AdminCategoria>();
    for (const c of categorias) map.set(c.id, c);
    return map;
  }, [categorias]);

  const counts = useMemo(() => {
    let publicado = 0;
    let rascunho = 0;
    let arquivado = 0;
    for (const item of itens) {
      if (item.status === 'publicado') publicado++;
      else if (item.status === 'rascunho') rascunho++;
      else if (item.status === 'arquivado') arquivado++;
    }
    return { publicado, rascunho, arquivado };
  }, [itens]);

  const filteredItens = useMemo(() => {
    const q = busca.trim().toLowerCase();
    return itens.filter((item) => {
      if (item.status !== tabStatus) return false;
      if (filtroTipo !== 'todos' && item.tipo !== filtroTipo) return false;
      if (q && !item.titulo.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [itens, tabStatus, filtroTipo, busca]);

  const handleChangeStatus = async (item: AdminItem, newStatus: ItemStatus) => {
    setActionBusyId(item.id);
    setError(null);
    try {
      await apiFetch(`/api/admin/itens/${item.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          tipo: item.tipo,
          titulo: item.titulo,
          descricao: item.descricao,
          categoria_id: item.categoria_id,
          subcategoria_id: item.subcategoria_id,
          endereco: item.endereco,
          maps_url: item.maps_url,
          lat: item.lat,
          lng: item.lng,
          inicio: item.inicio,
          fim: item.fim,
          preco: item.preco,
          link_externo: item.link_externo,
          foto_key: item.foto_key,
          status: newStatus,
        }),
      });
      await loadItens();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        setSessionExpired(true);
        return;
      }
      setError(err instanceof Error ? err.message : 'Erro ao atualizar status.');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setActionBusyId(target.id);
    setError(null);
    try {
      await apiFetch(`/api/admin/itens/${target.id}`, { method: 'DELETE' });
      setDeleteTarget(null);
      await loadItens();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        setSessionExpired(true);
        return;
      }
      setError(err instanceof Error ? err.message : 'Erro ao excluir item.');
    } finally {
      setActionBusyId(null);
    }
  };

  if (sessionExpired) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="max-w-sm w-full p-6 rounded-2xl border border-base-border text-center space-y-4">
          <img src={logoGrafite} alt="Base Hostel" className="h-8 w-auto mx-auto" />
          <p className="text-sm font-medium text-[#2B2B2B]">
            Sua sessão expirou. Recarregue a página para entrar de novo.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="w-full min-h-[44px] rounded-full bg-[#2B2B2B] text-[#F6FF72] text-sm font-semibold cursor-pointer"
          >
            Recarregar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#2B2B2B] flex flex-col">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-base-border">
        <div className="w-full max-w-3xl mx-auto px-4 py-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setScreen('lista');
                setEditingItem(null);
              }}
              className="flex items-center shrink-0 cursor-pointer"
            >
              <img src={logoGrafite} alt="Base Hostel" className="h-7 w-auto" />
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScreen('categorias')}
                className="inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-xl text-xs font-semibold text-[#2B2B2B] hover:bg-black/5 cursor-pointer"
              >
                <FolderTree className="w-4 h-4" />
                <span className="hidden sm:inline">Categorias</span>
              </button>
              <a
                href="/o-que-fazer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-xl text-xs font-semibold text-[#2B2B2B] hover:bg-black/5"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">Ver página pública</span>
              </a>
              <a
                href="/cdn-cgi/access/logout"
                className="inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-xl text-xs font-semibold text-base-text-muted hover:text-[#2B2B2B] hover:bg-black/5"
              >
                <LogOut className="w-4 h-4" />
                <span>Sair</span>
              </a>
            </div>
          </div>

          {email && (
            <div className="flex items-center justify-between text-xs text-base-text-muted">
              <span className="truncate">{email}</span>
              <a
                href="/o-que-fazer"
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden underline shrink-0 ml-2"
              >
                Ver página pública
              </a>
            </div>
          )}
        </div>
      </header>

      {/* Conteúdo */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-5">
        {loading ? (
          <div className="py-12 text-center text-sm text-base-text-muted">
            Carregando painel…
          </div>
        ) : screen === 'form' ? (
          <ItemForm
            item={editingItem}
            categorias={categorias}
            onReloadCategorias={loadCategorias}
            onSaved={async () => {
              await loadItens();
              setEditingItem(null);
              setScreen('lista');
            }}
            onCancel={() => {
              setEditingItem(null);
              setScreen('lista');
            }}
            onSessionExpired={handleSessionExpired}
          />
        ) : screen === 'categorias' ? (
          <CategoriasView
            categorias={categorias}
            onReload={loadCategorias}
            onBack={() => setScreen('lista')}
            onSessionExpired={handleSessionExpired}
          />
        ) : (
          <div className="space-y-4 pb-24">
            {error && (
              <div
                role="alert"
                className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Abas de status */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#E8FFF0]">
              {(
                [
                  { id: 'publicado', label: 'Publicados', count: counts.publicado },
                  { id: 'rascunho', label: 'Rascunhos', count: counts.rascunho },
                  { id: 'arquivado', label: 'Arquivados', count: counts.arquivado },
                ] as const
              ).map((t) => {
                const active = tabStatus === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTabStatus(t.id)}
                    className={`min-h-[44px] px-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'bg-[#2B2B2B] text-[#F6FF72]' : 'text-[#2B2B2B]'
                    }`}
                  >
                    {t.label} ({t.count})
                  </button>
                );
              })}
            </div>

            {/* Busca + Filtro por tipo */}
            <div className="space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-base-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Buscar por título..."
                  className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl border border-base-border text-sm bg-white"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'todos', label: 'Todos' },
                    { id: 'lugar', label: 'Lugares' },
                    { id: 'evento', label: 'Eventos' },
                    { id: 'passeio', label: 'Passeios' },
                  ] as const
                ).map((f) => {
                  const active = filtroTipo === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFiltroTipo(f.id)}
                      className={`min-h-[44px] px-3.5 rounded-full text-xs font-semibold border cursor-pointer ${
                        active
                          ? 'bg-[#2B2B2B] text-white border-[#2B2B2B]'
                          : 'bg-white text-[#2B2B2B] border-base-border'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lista de itens */}
            {filteredItens.length === 0 ? (
              <div className="p-8 rounded-2xl border border-base-border bg-[#E8FFF0]/40 text-center text-sm text-base-text-muted">
                Nenhum item encontrado nesta aba.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItens.map((item) => {
                  const cat = catMap.get(item.categoria_id);
                  const inicial = (cat?.nome?.charAt(0) || 'B').toUpperCase();
                  const dataStr = formatDataBelem(item.inicio);
                  const past = isItemPast(item);
                  const busy = actionBusyId === item.id;

                  return (
                    <article
                      key={item.id}
                      className="p-3.5 rounded-2xl border border-base-border bg-white space-y-3"
                    >
                      <div className="flex gap-3">
                        {/* Miniatura */}
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#C4FFD6] flex items-center justify-center">
                          {item.foto_url ? (
                            <img
                              src={item.foto_url}
                              alt={item.titulo}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="font-display text-xl font-semibold text-[#2B2B2B]/80">
                              {inicial}
                            </span>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#E8FFF0] text-[#2B2B2B]">
                              {TIPO_LABEL[item.tipo]}
                            </span>
                            {cat && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-black/5 text-[#2B2B2B]">
                                {cat.nome}
                              </span>
                            )}
                            {past && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900">
                                Já passou
                              </span>
                            )}
                          </div>
                          <h3 className="font-display text-sm font-semibold text-[#2B2B2B] break-words">
                            {item.titulo}
                          </h3>
                          {dataStr && (
                            <p className="mt-0.5 text-xs text-base-text-muted">{dataStr}</p>
                          )}
                        </div>
                      </div>

                      {/* Ações */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-base-border">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => {
                            setEditingItem(item);
                            setScreen('form');
                          }}
                          className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl text-xs font-semibold bg-[#E8FFF0] text-[#2B2B2B] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Editar
                        </button>

                        {item.status === 'publicado' ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleChangeStatus(item, 'rascunho')}
                            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl text-xs font-semibold border border-base-border text-[#2B2B2B] cursor-pointer"
                          >
                            <EyeOff className="w-3.5 h-3.5" />
                            Despublicar
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleChangeStatus(item, 'publicado')}
                            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl text-xs font-semibold bg-[#2B2B2B] text-[#F6FF72] cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Publicar
                          </button>
                        )}

                        {item.status !== 'arquivado' && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleChangeStatus(item, 'arquivado')}
                            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl text-xs font-semibold border border-base-border text-base-text-muted cursor-pointer"
                          >
                            <Archive className="w-3.5 h-3.5" />
                            Arquivar
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => setDeleteTarget(item)}
                          className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl text-xs font-semibold border border-red-200 text-red-700 cursor-pointer ml-auto"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Excluir
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Botão fixo "+ Novo" */}
            <div className="fixed bottom-5 right-5 z-30">
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setScreen('form');
                }}
                className="inline-flex items-center gap-2 min-h-[52px] px-5 rounded-full bg-[#2B2B2B] text-[#F6FF72] font-semibold text-sm shadow-lg active:scale-95 transition-transform cursor-pointer"
              >
                <Plus className="w-5 h-5" />
                Novo
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Modal de confirmação de exclusão */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-xl">
            <h3 className="font-display text-base font-semibold text-[#2B2B2B]">
              Confirmar exclusão
            </h3>
            <p className="text-sm text-base-text-muted">
              Excluir &lsquo;{deleteTarget.titulo}&rsquo;? A foto também será apagada. Isso não
              pode ser desfeito.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 min-h-[44px] rounded-full border border-base-border text-sm font-semibold text-[#2B2B2B] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={actionBusyId === deleteTarget.id}
                onClick={handleConfirmDelete}
                className="flex-1 min-h-[44px] rounded-full bg-red-600 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
              >
                {actionBusyId === deleteTarget.id ? 'Excluindo…' : 'Excluir'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
