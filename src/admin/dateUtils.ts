import type { AdminItem } from './types';

/**
 * Converte valor de <input type="datetime-local"> ("YYYY-MM-DDTHH:mm")
 * diretamente para ISO 8601 com fuso fixo de Belém (-03:00),
 * sem usar o fuso horário do aparelho.
 */
export function localInputToBelemIso(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(trimmed)) {
    return `${trimmed}:00-03:00`;
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    return `${trimmed}-03:00`;
  }
  return trimmed;
}

/**
 * Converte ISO 8601 com fuso -03:00 (ex.: "2026-12-12T19:00:00-03:00")
 * para o formato de <input type="datetime-local"> ("2026-12-12T19:00")
 * preservando exatamente o horário de Belém.
 */
export function belemIsoToLocalInput(iso: string | null): string {
  if (!iso) return '';
  // Se já estiver com offset -03:00, extrair diretamente YYYY-MM-DDTHH:mm
  const match = iso.match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/);
  if (match && iso.endsWith('-03:00')) {
    return match[1];
  }
  // Fallback: converter para America/Belem (UTC-3)
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const belemMs = date.getTime() - 3 * 60 * 60 * 1000;
  const d = new Date(belemMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(
    d.getUTCHours()
  )}:${pad(d.getUTCMinutes())}`;
}

export function formatDataBelem(isoString: string | null): string | null {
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

export function isItemPast(item: AdminItem): boolean {
  if (item.tipo === 'lugar') return false;
  const ref = item.fim || item.inicio;
  if (!ref) return false;
  const ts = Date.parse(ref);
  if (Number.isNaN(ts)) return false;
  return ts < Date.now();
}
