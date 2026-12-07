import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Check, Pencil, AlertCircle } from 'lucide-react';
import type { AdminCategoria } from './types';
import { apiFetch, SessionExpiredError } from './api';

interface CategoriasViewProps {
  categorias: AdminCategoria[];
  onReload: () => Promise<void>;
  onBack: () => void;
  onSessionExpired: () => void;
}

export const CategoriasView: React.FC<CategoriasViewProps> = ({
  categorias,
  onReload,
  onBack,
  onSessionExpired,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [editingCatId, setEditingCatId] = useState<number | null>(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [newSubByCat, setNewSubByCat] = useState<Record<number, string>>({});
  const [busy, setBusy] = useState(false);

  const handleRenameCategoria = async (id: number) => {
    const trimmed = editingCatName.trim();
    if (!trimmed) return;
    setBusy(true);
    setError(null);
    try {
      await apiFetch(`/api/admin/categorias/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ nome: trimmed }),
      });
      setEditingCatId(null);
      await onReload();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      setError(err instanceof Error ? err.message : 'Erro ao renomear categoria.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteCategoria = async (id: number) => {
    setBusy(true);
    setError(null);
    try {
      await apiFetch(`/api/admin/categorias/${id}`, { method: 'DELETE' });
      await onReload();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      setError(err instanceof Error ? err.message : 'Erro ao excluir categoria.');
    } finally {
      setBusy(false);
    }
  };

  const handleCreateSub = async (categoriaId: number) => {
    const nome = (newSubByCat[categoriaId] ?? '').trim();
    if (!nome) return;
    setBusy(true);
    setError(null);
    try {
      await apiFetch('/api/admin/subcategorias', {
        method: 'POST',
        body: JSON.stringify({ categoria_id: categoriaId, nome }),
      });
      setNewSubByCat((prev) => ({ ...prev, [categoriaId]: '' }));
      await onReload();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      setError(err instanceof Error ? err.message : 'Erro ao criar subcategoria.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteSub = async (id: number) => {
    setBusy(true);
    setError(null);
    try {
      await apiFetch(`/api/admin/subcategorias/${id}`, { method: 'DELETE' });
      await onReload();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      setError(err instanceof Error ? err.message : 'Erro ao excluir subcategoria.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5 pb-12">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl text-sm font-medium text-[#2B2B2B] hover:bg-black/5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <h2 className="font-display text-lg font-semibold text-[#2B2B2B]">Categorias</h2>
        <div className="w-16" />
      </div>

      {error && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-4">
        {categorias.map((cat) => (
          <div key={cat.id} className="p-4 rounded-2xl border border-base-border bg-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              {editingCatId === cat.id ? (
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={editingCatName}
                    onChange={(e) => setEditingCatName(e.target.value)}
                    className="flex-1 min-h-[44px] px-3 rounded-xl border border-base-border text-sm"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleRenameCategoria(cat.id)}
                    className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-xl bg-[#2B2B2B] text-[#F6FF72] cursor-pointer"
                    aria-label="Salvar nome"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="font-display font-semibold text-base text-[#2B2B2B]">
                      {cat.nome}
                    </h3>
                    <p className="text-xs text-base-text-muted">/{cat.slug}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setEditingCatName(cat.nome);
                      }}
                      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl hover:bg-black/5 text-[#2B2B2B] cursor-pointer"
                      aria-label={`Renomear ${cat.nome}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleDeleteCategoria(cat.id)}
                      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl hover:bg-red-50 text-red-700 cursor-pointer"
                      aria-label={`Excluir ${cat.nome}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Subcategorias */}
            {cat.subcategorias.length > 0 && (
              <div className="space-y-1.5 pl-2 border-l-2 border-[#C4FFD6]">
                {cat.subcategorias.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between gap-2 text-sm text-[#2B2B2B]"
                  >
                    <span>{sub.nome}</span>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleDeleteSub(sub.id)}
                      className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl hover:bg-red-50 text-red-700 cursor-pointer"
                      aria-label={`Excluir subcategoria ${sub.nome}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Nova subcategoria */}
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newSubByCat[cat.id] ?? ''}
                onChange={(e) =>
                  setNewSubByCat((prev) => ({ ...prev, [cat.id]: e.target.value }))
                }
                placeholder="Nova subcategoria..."
                className="flex-1 min-h-[44px] px-3 rounded-xl border border-base-border text-sm"
              />
              <button
                type="button"
                disabled={busy || !(newSubByCat[cat.id] ?? '').trim()}
                onClick={() => handleCreateSub(cat.id)}
                className="inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-xl text-xs font-semibold bg-[#E8FFF0] text-[#2B2B2B] hover:bg-[#C4FFD6] disabled:opacity-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Adicionar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
