import { startOfMonth, endOfMonth, subMonths, format } from 'date-fns';

/**
 * Retorna el primer y último día del mes actual.
 */
export function getCurrentMonthRange(): { start: Date; end: Date } {
  const now = new Date();
  return {
    start: startOfMonth(now),
    end: endOfMonth(now),
  };
}

/**
 * Retorna el primer y último día de un mes previo.
 */
export function getPreviousMonthRange(monthsAgo: number = 1): {
  start: Date;
  end: Date;
} {
  const prev = subMonths(new Date(), monthsAgo);
  return {
    start: startOfMonth(prev),
    end: endOfMonth(prev),
  };
}

/**
 * Retorna etiqueta de mes/año (ej: "Jun 2026")
 */
export function getMonthLabel(date: Date): string {
  return format(date, 'MMM yyyy');
}

/**
 * Retorna los últimos N meses como array de fechas (inicio de mes)
 */
export function getLastNMonths(n: number): Date[] {
  return Array.from({ length: n }, (_, i) =>
    startOfMonth(subMonths(new Date(), n - 1 - i))
  );
}
