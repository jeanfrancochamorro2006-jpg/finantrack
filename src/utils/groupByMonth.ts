import { parseISO, isValid, format } from 'date-fns';
import { es } from 'date-fns/locale';

export interface MonthGroup<T> {
  /** Clave ordenable 'YYYY-MM' */
  key: string;
  /** Etiqueta legible, ej: "Junio 2026" */
  label: string;
  /** Suma de los montos del mes */
  total: number;
  /** Movimientos del mes (mantienen el orden de entrada) */
  items: T[];
}

/**
 * Agrupa una lista de movimientos por mes y calcula el subtotal de cada uno.
 * Los grupos se devuelven del mes más reciente al más antiguo.
 */
export function groupByMonth<T extends { date: Date | string; amount: number }>(
  items: T[]
): MonthGroup<T>[] {
  const groups = new Map<string, MonthGroup<T>>();

  for (const item of items) {
    const d = typeof item.date === 'string' ? parseISO(item.date) : item.date;
    if (!isValid(d)) continue;

    const key = format(d, 'yyyy-MM');
    let group = groups.get(key);
    if (!group) {
      const raw = format(d, 'LLLL yyyy', { locale: es }); // "junio 2026"
      group = {
        key,
        label: raw.charAt(0).toUpperCase() + raw.slice(1),
        total: 0,
        items: [],
      };
      groups.set(key, group);
    }
    group.items.push(item);
    group.total += item.amount;
  }

  return Array.from(groups.values()).sort((a, b) => (a.key < b.key ? 1 : -1));
}
