import React, { useEffect, useState } from 'react';
import { ArrowLeft, Camera, Trash2, Plus, AlertCircle } from 'lucide-react';
import type { AdminCategoria, AdminItem, ItemPayload, ItemStatus, ItemTipo } from './types';
import { apiFetch, SessionExpiredError, ValidationError } from './api';
import { belemIsoToLocalInput, localInputToBelemIso } from './dateUtils';
import { compressAndUploadPhoto } from './imageUtils';

interface ItemFormProps {
  item: AdminItem | null;
  categorias: AdminCategoria[];
  onReloadCategorias: () => Promise<void>;
  onSaved: () => Promise<void>;
  onCancel: () => void;
  onSessionExpired: () => void;
}

const TIPOS: { id: ItemTipo; label: string }[] = [
  { id: 'lugar', label: 'Lugar' },
  { id: 'evento', label: 'Evento' },
  { id: 'passeio', label: 'Passeio' },
];

function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}

export const ItemForm: React.FC<ItemFormProps> = ({
  item,
  categorias,
  onReloadCategorias,
  onSaved,
  onCancel,
  onSessionExpired,
}) => {
  const isEditing = Boolean(item);
  const [tipo, setTipo] = useState<ItemTipo>(item?.tipo ?? 'lugar');
  const [titulo, setTitulo] = useState(item?.titulo ?? '');
  const [slug, setSlug] = useState(item?.slug ?? '');
  const [slugManual, setSlugManual] = useState(Boolean(item?.slug));
  const [descricao, setDescricao] = useState(item?.descricao ?? '');
  const [textoLongo, setTextoLongo] = useState(item?.texto_longo ?? '');
  const [categoriaId, setCategoriaId] = useState<string>(
    item?.categoria_id ? String(item.categoria_id) : categorias[0]?.id ? String(categorias[0].id) : ''
  );
  const [subcategoriaId, setSubcategoriaId] = useState<string>(
    item?.subcategoria_id ? String(item.subcategoria_id) : ''
  );
  const [localNome, setLocalNome] = useState(item?.local_nome ?? '');
  const [endereco, setEndereco] = useState(item?.endereco ?? '');
  const [mapsUrl, setMapsUrl] = useState(item?.maps_url ?? '');
  const [preco, setPreco] = useState(item?.preco ?? '');
  const [linkExterno, setLinkExterno] = useState(item?.link_externo ?? '');
  const [inicio, setInicio] = useState(belemIsoToLocalInput(item?.inicio ?? null));
  const [fim, setFim] = useState(belemIsoToLocalInput(item?.fim ?? null));
  const [eventoAnual, setEventoAnual] = useState<boolean>(Boolean(item?.evento_anual));
  const [fotoKey, setFotoKey] = useState<string | null>(item?.foto_key ?? null);
  const [fotoUrl, setFotoUrl] = useState<string | null>(item?.foto_url ?? null);

  const [dirty, setDirty] = useState(false);
  const [showUnsavedPrompt, setShowUnsavedPrompt] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Nova subcategoria inline
  const [addingSub, setAddingSub] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [subSaving, setSubSaving] = useState(false);
  const [subError, setSubError] = useState<string | null>(null);

  const selectedCategoria = categorias.find((c) => String(c.id) === categoriaId);
  const subcategorias = selectedCategoria?.subcategorias ?? [];

  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [dirty]);

  const markDirty = () => {
    if (!dirty) setDirty(true);
  };

  const handleBack = () => {
    if (dirty && !saving) {
      setShowUnsavedPrompt(true);
    } else {
      onCancel();
    }
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setPhotoError(null);
    setUploadingPhoto(true);
    try {
      const res = await compressAndUploadPhoto(file);
      setFotoKey(res.foto_key);
      setFotoUrl(res.foto_url);
      markDirty();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      setPhotoError(err instanceof Error ? err.message : 'Erro ao enviar foto.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleCreateSubcategoria = async () => {
    const trimmed = newSubName.trim();
    if (!trimmed || !categoriaId) return;
    setSubSaving(true);
    setSubError(null);
    try {
      const res = await apiFetch<{ subcategoria: { id: number } }>('/api/admin/subcategorias', {
        method: 'POST',
        body: JSON.stringify({ categoria_id: Number(categoriaId), nome: trimmed }),
      });
      await onReloadCategorias();
      setSubcategoriaId(String(res.subcategoria.id));
      setNewSubName('');
      setAddingSub(false);
      markDirty();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      if (err instanceof ValidationError) {
        setSubError(Object.values(err.campos)[0] || err.message);
      } else {
        setSubError(err instanceof Error ? err.message : 'Erro ao criar subcategoria.');
      }
    } finally {
      setSubSaving(false);
    }
  };

  const handleSubmit = async (targetStatus: ItemStatus) => {
    setSaving(true);
    setGeneralError(null);
    setFieldErrors({});

    const payload: ItemPayload = {
      tipo,
      titulo: titulo.trim(),
      slug: slug.trim().toLowerCase(),
      descricao: descricao.trim() || null,
      texto_longo: textoLongo.trim() || null,
      categoria_id: Number(categoriaId),
      subcategoria_id: subcategoriaId ? Number(subcategoriaId) : null,
      local_nome: localNome.trim() || null,
      endereco: endereco.trim() || null,
      maps_url: mapsUrl.trim() || null,
      inicio: tipo === 'lugar' ? null : localInputToBelemIso(inicio),
      fim: tipo === 'lugar' ? null : localInputToBelemIso(fim),
      preco: preco.trim() || null,
      link_externo: linkExterno.trim() || null,
      foto_key: fotoKey,
      status: targetStatus,
      evento_anual: tipo === 'lugar' ? 0 : eventoAnual ? 1 : 0,
    };

    try {
      if (isEditing && item) {
        await apiFetch(`/api/admin/itens/${item.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/api/admin/itens', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setDirty(false);
      await onSaved();
    } catch (err) {
      if (err instanceof SessionExpiredError) {
        onSessionExpired();
        return;
      }
      if (err instanceof ValidationError) {
        setFieldErrors(err.campos);
        setGeneralError('Verifique os campos destacados abaixo.');
      } else {
        setGeneralError(err instanceof Error ? err.message : 'Erro ao salvar item.');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pb-28">
      {/* Barra superior do formulário */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl text-sm font-medium text-[#2B2B2B] hover:bg-black/5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </button>
        <h2 className="font-display text-lg font-semibold text-[#2B2B2B]">
          {isEditing ? 'Editar item' : 'Novo item'}
        </h2>
        <div className="w-16" />
      </div>

      {showUnsavedPrompt && (
        <div className="mb-5 p-4 rounded-2xl border border-[#2B2B2B]/20 bg-[#F6FF72]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm font-medium text-[#2B2B2B]">
            Você tem alterações não salvas. Deseja sair mesmo assim?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowUnsavedPrompt(false)}
              className="min-h-[44px] px-4 rounded-xl text-xs font-semibold border border-base-border bg-white cursor-pointer"
            >
              Continuar editando
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[44px] px-4 rounded-xl text-xs font-semibold bg-[#2B2B2B] text-white cursor-pointer"
            >
              Sair sem salvar
            </button>
          </div>
        </div>
      )}

      {generalError && (
        <div
          role="alert"
          className="mb-5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{generalError}</span>
        </div>
      )}

      <div className="space-y-5">
        {/* Tipo */}
        <div>
          <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Tipo *</label>
          <div className="grid grid-cols-3 gap-2">
            {TIPOS.map((t) => {
              const active = tipo === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTipo(t.id);
                    markDirty();
                  }}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2B2B2B] text-[#F6FF72]'
                      : 'bg-[#E8FFF0] text-[#2B2B2B] hover:bg-[#C4FFD6]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          {fieldErrors.tipo && <p className="mt-1.5 text-xs text-red-600">{fieldErrors.tipo}</p>}
        </div>

        {/* Título */}
        <div>
          <label htmlFor="admin-titulo" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
            Título *
          </label>
          <input
            id="admin-titulo"
            type="text"
            value={titulo}
            maxLength={120}
            onChange={(e) => {
              const nextTitulo = e.target.value;
              setTitulo(nextTitulo);
              if (!slugManual) {
                setSlug(slugify(nextTitulo));
              }
              markDirty();
            }}
            placeholder="Ex.: Roda de Carimbó na Cidade Velha"
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-base-border text-sm bg-white"
          />
          {fieldErrors.titulo && <p className="mt-1.5 text-xs text-red-600">{fieldErrors.titulo}</p>}
        </div>

        {/* Slug (URL da página) */}
        <div>
          <label htmlFor="admin-slug" className="block text-sm font-semibold text-[#2B2B2B] mb-1">
            Endereço da página (gerado automaticamente) *
          </label>
          <p className="text-xs text-base-text-muted mb-1.5 break-all">
            URL: <span className="font-mono text-[#2B2B2B]">basehostel.com.br/o-que-fazer/{slug || 'seu-slug'}</span>
          </p>
          <input
            id="admin-slug"
            type="text"
            value={slug}
            maxLength={80}
            onChange={(e) => {
              setSlugManual(true);
              setSlug(e.target.value.toLowerCase());
              markDirty();
            }}
            placeholder="ex: mangal-das-garcas"
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-base-border text-sm font-mono bg-white"
          />
          {isEditing && item?.slug && (
            <p className="mt-1 text-xs text-base-text-muted">
              Atenção: alterar o slug de um item já salvo muda a URL pública da página.
            </p>
          )}
          {fieldErrors.slug && <p className="mt-1.5 text-xs text-red-600">{fieldErrors.slug}</p>}
        </div>

        {/* Descrição */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="admin-descricao" className="text-sm font-semibold text-[#2B2B2B]">
              Descrição
            </label>
            <span className="text-xs text-base-text-muted">{descricao.length}/1000</span>
          </div>
          <textarea
            id="admin-descricao"
            rows={4}
            maxLength={1000}
            value={descricao}
            onChange={(e) => {
              setDescricao(e.target.value);
              markDirty();
            }}
            placeholder="Conte o que torna esse lugar, evento ou passeio especial..."
            className="w-full p-3.5 rounded-xl border border-base-border text-sm bg-white resize-y"
          />
          {fieldErrors.descricao && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.descricao}</p>
          )}
        </div>

        {/* Texto longo (página do item) */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="admin-texto-longo" className="text-sm font-semibold text-[#2B2B2B]">
              Texto completo da página (opcional)
            </label>
            <span
              className={`text-xs ${textoLongo.length > 5000 ? 'text-red-600 font-semibold' : 'text-base-text-muted'}`}
            >
              {textoLongo.length}/5000
            </span>
          </div>
          <textarea
            id="admin-texto-longo"
            rows={5}
            value={textoLongo}
            onChange={(e) => {
              setTextoLongo(e.target.value);
              markDirty();
            }}
            placeholder="Dicas extras, como chegar saindo do Base Hostel, melhores horários e o que esperar..."
            className="w-full p-3.5 rounded-xl border border-base-border text-sm bg-white resize-y"
          />
          {fieldErrors.texto_longo && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.texto_longo}</p>
          )}
        </div>

        {/* Categoria e Subcategoria */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="admin-categoria" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
              Categoria *
            </label>
            <select
              id="admin-categoria"
              value={categoriaId}
              onChange={(e) => {
                setCategoriaId(e.target.value);
                setSubcategoriaId('');
                setAddingSub(false);
                markDirty();
              }}
              className="w-full min-h-[44px] px-3 rounded-xl border border-base-border text-sm bg-white"
            >
              <option value="">Selecione...</option>
              {categorias.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nome}
                </option>
              ))}
            </select>
            {fieldErrors.categoria_id && (
              <p className="mt-1.5 text-xs text-red-600">{fieldErrors.categoria_id}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="admin-subcategoria" className="text-sm font-semibold text-[#2B2B2B]">
                Subcategoria
              </label>
              {categoriaId && (
                <button
                  type="button"
                  onClick={() => {
                    setAddingSub((v) => !v);
                    setSubError(null);
                  }}
                  className="text-xs font-semibold text-[#2B2B2B] underline cursor-pointer"
                >
                  + Nova subcategoria
                </button>
              )}
            </div>
            <select
              id="admin-subcategoria"
              value={subcategoriaId}
              disabled={!categoriaId}
              onChange={(e) => {
                setSubcategoriaId(e.target.value);
                markDirty();
              }}
              className="w-full min-h-[44px] px-3 rounded-xl border border-base-border text-sm bg-white disabled:opacity-50"
            >
              <option value="">Nenhuma</option>
              {subcategorias.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome}
                </option>
              ))}
            </select>
            {fieldErrors.subcategoria_id && (
              <p className="mt-1.5 text-xs text-red-600">{fieldErrors.subcategoria_id}</p>
            )}
          </div>
        </div>

        {/* Criação rápida de subcategoria */}
        {addingSub && categoriaId && (
          <div className="p-3.5 rounded-xl bg-[#E8FFF0]/70 border border-base-border space-y-2">
            <p className="text-xs font-semibold text-[#2B2B2B]">
              Nova subcategoria em {selectedCategoria?.nome}
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSubName}
                onChange={(e) => setNewSubName(e.target.value)}
                placeholder="Nome da subcategoria"
                className="flex-1 min-h-[44px] px-3 rounded-xl border border-base-border text-sm bg-white"
              />
              <button
                type="button"
                disabled={subSaving || !newSubName.trim()}
                onClick={handleCreateSubcategoria}
                className="inline-flex items-center gap-1 min-h-[44px] px-4 rounded-xl text-xs font-semibold bg-[#2B2B2B] text-white disabled:opacity-50 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {subSaving ? 'Criando…' : 'Criar'}
              </button>
            </div>
            {subError && <p className="text-xs text-red-600">{subError}</p>}
          </div>
        )}

        {/* Datas (somente para Evento / Passeio) */}
        {tipo !== 'lugar' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="admin-inicio" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
                Início * (horário de Belém)
              </label>
              <input
                id="admin-inicio"
                type="datetime-local"
                value={inicio}
                onChange={(e) => {
                  setInicio(e.target.value);
                  markDirty();
                }}
                className="w-full min-h-[44px] px-3 rounded-xl border border-base-border text-sm bg-white"
              />
              {fieldErrors.inicio && (
                <p className="mt-1.5 text-xs text-red-600">{fieldErrors.inicio}</p>
              )}
            </div>

            <div>
              <label htmlFor="admin-fim" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
                Fim (opcional)
              </label>
              <input
                id="admin-fim"
                type="datetime-local"
                value={fim}
                onChange={(e) => {
                  setFim(e.target.value);
                  markDirty();
                }}
                className="w-full min-h-[44px] px-3 rounded-xl border border-base-border text-sm bg-white"
              />
              {fieldErrors.fim && <p className="mt-1.5 text-xs text-red-600">{fieldErrors.fim}</p>}
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-base-border bg-[#E8FFF0]/50 cursor-pointer">
                <input
                  id="admin-evento-anual"
                  type="checkbox"
                  checked={eventoAnual}
                  onChange={(e) => {
                    setEventoAnual(e.target.checked);
                    markDirty();
                  }}
                  className="mt-0.5 w-5 h-5 accent-[#2B2B2B] rounded cursor-pointer"
                />
                <span>
                  <span className="block text-sm font-semibold text-[#2B2B2B]">
                    Evento anual (acontece todo ano)
                  </span>
                  <span className="block text-xs text-base-text-muted mt-0.5">
                    Depois da data, a página continua no Google. No próximo ano, é só atualizar a data.
                  </span>
                </span>
              </label>
              {fieldErrors.evento_anual && (
                <p className="mt-1.5 text-xs text-red-600">{fieldErrors.evento_anual}</p>
              )}
            </div>
          </div>
        )}

        {/* Nome do local */}
        <div>
          <label htmlFor="admin-local-nome" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
            Nome do local / espaço (opcional)
          </label>
          <input
            id="admin-local-nome"
            type="text"
            maxLength={120}
            value={localNome}
            onChange={(e) => {
              setLocalNome(e.target.value);
              markDirty();
            }}
            placeholder="Ex.: Theatro da Paz, Estação das Docas"
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-base-border text-sm bg-white"
          />
          {fieldErrors.local_nome && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.local_nome}</p>
          )}
        </div>

        {/* Endereço e Preço */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="admin-endereco" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
              Endereço
            </label>
            <input
              id="admin-endereco"
              type="text"
              maxLength={200}
              value={endereco}
              onChange={(e) => {
                setEndereco(e.target.value);
                markDirty();
              }}
              placeholder="Rua, bairro, Belém - PA"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-base-border text-sm bg-white"
            />
            {fieldErrors.endereco && (
              <p className="mt-1.5 text-xs text-red-600">{fieldErrors.endereco}</p>
            )}
          </div>

          <div>
            <label htmlFor="admin-preco" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
              Preço
            </label>
            <input
              id="admin-preco"
              type="text"
              maxLength={60}
              value={preco}
              onChange={(e) => {
                setPreco(e.target.value);
                markDirty();
              }}
              placeholder="Ex.: Gratuito, R$ 20"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-base-border text-sm bg-white"
            />
            {fieldErrors.preco && (
              <p className="mt-1.5 text-xs text-red-600">{fieldErrors.preco}</p>
            )}
          </div>
        </div>

        {/* Maps URL */}
        <div>
          <label htmlFor="admin-maps" className="block text-sm font-semibold text-[#2B2B2B] mb-1">
            Link do Google Maps
          </label>
          <p className="text-xs text-base-text-muted mb-1.5">
            Opcional — cole o link de compartilhar do Maps
          </p>
          <input
            id="admin-maps"
            type="url"
            maxLength={500}
            value={mapsUrl}
            onChange={(e) => {
              setMapsUrl(e.target.value);
              markDirty();
            }}
            placeholder="https://maps.app.goo.gl/..."
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-base-border text-sm bg-white"
          />
          {fieldErrors.maps_url && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.maps_url}</p>
          )}
        </div>

        {/* Link externo */}
        <div>
          <label htmlFor="admin-link" className="block text-sm font-semibold text-[#2B2B2B] mb-1.5">
            Link para mais informações
          </label>
          <input
            id="admin-link"
            type="url"
            maxLength={500}
            value={linkExterno}
            onChange={(e) => {
              setLinkExterno(e.target.value);
              markDirty();
            }}
            placeholder="https://..."
            className="w-full min-h-[44px] px-3.5 rounded-xl border border-base-border text-sm bg-white"
          />
          {fieldErrors.link_externo && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.link_externo}</p>
          )}
        </div>

        {/* Foto */}
        <div>
          <span className="block text-sm font-semibold text-[#2B2B2B] mb-2">Foto</span>
          {fotoUrl ? (
            <div className="space-y-2.5">
              <div className="relative rounded-2xl overflow-hidden border border-base-border aspect-[16/10] bg-[#E8FFF0]">
                <img src={fotoUrl} alt="Prévia" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl text-xs font-semibold bg-[#E8FFF0] text-[#2B2B2B] hover:bg-[#C4FFD6] cursor-pointer">
                  <Camera className="w-4 h-4" />
                  {uploadingPhoto ? 'Enviando…' : 'Trocar foto'}
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploadingPhoto}
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  disabled={uploadingPhoto}
                  onClick={() => {
                    setFotoKey(null);
                    setFotoUrl(null);
                    markDirty();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl text-xs font-semibold border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Remover foto
                </button>
              </div>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-2 min-h-[120px] p-5 rounded-2xl border-2 border-dashed border-base-border bg-[#E8FFF0]/40 hover:bg-[#E8FFF0]/70 cursor-pointer text-center">
              <Camera className="w-6 h-6 text-[#2B2B2B]" />
              <span className="text-sm font-semibold text-[#2B2B2B]">
                {uploadingPhoto ? 'Comprimindo e enviando foto…' : 'Escolher foto ou abrir câmera'}
              </span>
              <span className="text-xs text-base-text-muted">
                A foto é otimizada automaticamente no aparelho
              </span>
              <input
                type="file"
                accept="image/*"
                disabled={uploadingPhoto}
                onChange={handlePhotoChange}
                className="sr-only"
              />
            </label>
          )}
          {photoError && <p className="mt-1.5 text-xs text-red-600">{photoError}</p>}
          {fieldErrors.foto_key && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.foto_key}</p>
          )}
        </div>
      </div>

      {/* Rodapé fixo com ações */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-base-border">
        <div className="w-full max-w-3xl mx-auto px-4 py-3 flex gap-2.5">
          {isEditing && item ? (
            <>
              <button
                type="button"
                disabled={saving || uploadingPhoto}
                onClick={() => handleSubmit(item.status)}
                className="flex-1 min-h-[44px] px-4 rounded-full text-sm font-semibold border border-base-border text-[#2B2B2B] hover:bg-black/5 disabled:opacity-50 cursor-pointer"
              >
                {saving ? 'Salvando…' : 'Salvar'}
              </button>
              <button
                type="button"
                disabled={saving || uploadingPhoto}
                onClick={() =>
                  handleSubmit(item.status === 'publicado' ? 'rascunho' : 'publicado')
                }
                className="flex-1 min-h-[44px] px-4 rounded-full text-sm font-semibold bg-[#2B2B2B] text-[#F6FF72] hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {saving
                  ? 'Salvando…'
                  : item.status === 'publicado'
                    ? 'Despublicar'
                    : 'Publicar'}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                disabled={saving || uploadingPhoto}
                onClick={() => handleSubmit('rascunho')}
                className="flex-1 min-h-[44px] px-4 rounded-full text-sm font-semibold border border-base-border text-[#2B2B2B] hover:bg-black/5 disabled:opacity-50 cursor-pointer"
              >
                {saving ? 'Salvando…' : 'Salvar rascunho'}
              </button>
              <button
                type="button"
                disabled={saving || uploadingPhoto}
                onClick={() => handleSubmit('publicado')}
                className="flex-1 min-h-[44px] px-4 rounded-full text-sm font-semibold bg-[#2B2B2B] text-[#F6FF72] hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {saving ? 'Salvando…' : 'Publicar'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
