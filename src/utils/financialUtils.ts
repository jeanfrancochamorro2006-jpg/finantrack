/**
 * Calcula el porcentaje de progreso de una meta.
 */
export function calculateGoalProgress(
  current: number,
  target: number
): number {
  if (target <= 0) return 0;
  return Math.min((current / target) * 100, 100);
}

/**
 * Calcula el balance neto (ingresos - gastos).
 */
export function calculateBalance(income: number, expenses: number): number {
  return income - expenses;
}

/**
 * Calcula la tasa de ahorro como porcentaje del ingreso.
 */
export function calculateSavingsRate(
  savings: number,
  income: number
): number {
  if (income <= 0) return 0;
  return (savings / income) * 100;
}

/**
 * Calcula el porcentaje de variación entre dos períodos.
 */
export function calculateVariationPercent(
  current: number,
  previous: number
): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Estima los meses necesarios para alcanzar una meta.
 */
export function estimateMonthsToGoal(
  current: number,
  target: number,
  monthlySavings: number
): number | null {
  const remaining = target - current;
  if (remaining <= 0) return 0;
  if (monthlySavings <= 0) return null;
  return Math.ceil(remaining / monthlySavings);
}

/**
 * Redondea al número de decimales especificado.
 */
export function round(value: number, decimals: number = 2): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}
