import { format, formatDistanceToNow, parseISO, isValid } from 'date-fns';
import { es } from 'date-fns/locale';

/** Moneda única de la app: Soles peruanos. */
export const APP_CURRENCY = 'PEN';

/**
 * Formatea un número como moneda (Soles por defecto).
 */
export function formatCurrency(
  amount: number,
  currency: string = APP_CURRENCY
): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formatea una fecha a string legible (ej: "20 jun 2026")
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return '—';
  return format(d, "d MMM yyyy", { locale: es });
}

/**
 * Formatea una fecha para inputs tipo date (YYYY-MM-DD)
 */
export function formatDateInput(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return '';
  return format(d, 'yyyy-MM-dd');
}

/**
 * Retorna tiempo relativo (ej: "hace 2 días")
 */
export function formatRelativeDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return '—';
  return formatDistanceToNow(d, { addSuffix: true, locale: es });
}

/**
 * Formatea un porcentaje
 */
export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Formatea un número grande con K, M sufijos
 */
export function formatCompact(amount: number): string {
  return new Intl.NumberFormat('es-PE', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);
}
