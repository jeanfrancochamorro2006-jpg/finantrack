import type { MonthlyData } from '@/hooks/useDashboard';
import { formatCurrency } from '@/lib/formatters';
import { calculateVariationPercent } from '@/utils/financialUtils';

export type InsightType = 'success' | 'warning' | 'error' | 'info';

export interface Insight {
  id: string;
  type: InsightType;
  title: string;
  description: string;
  metric?: string;
}

/**
 * Genera insights automáticos basados en los datos históricos.
 */
export function generateInsights(
  historicalData: MonthlyData[],
  currency: string = 'PEN'
): Insight[] {
  const insights: Insight[] = [];

  if (historicalData.length < 2) {
    insights.push({
      id: 'no-data',
      type: 'info',
      title: 'Pocos datos disponibles',
      description: 'Agrega más transacciones para obtener insights personalizados sobre tus finanzas.',
    });
    return insights;
  }

  const current = historicalData[historicalData.length - 1];
  const previous = historicalData[historicalData.length - 2];

  // 1. Variación de gastos
  const expenseVar = calculateVariationPercent(current.expenses, previous.expenses);
  if (expenseVar > 10) {
    insights.push({
      id: 'expenses-up',
      type: 'warning',
      title: 'Gastos en aumento',
      description: `Gastaste ${Math.abs(expenseVar).toFixed(1)}% más que el mes anterior. Revisa tus gastos recurrentes.`,
      metric: `+${expenseVar.toFixed(1)}%`,
    });
  } else if (expenseVar < -5) {
    insights.push({
      id: 'expenses-down',
      type: 'success',
      title: '¡Gastos reducidos!',
      description: `Redujiste tus gastos en ${Math.abs(expenseVar).toFixed(1)}% respecto al mes anterior. Excelente disciplina.`,
      metric: `${expenseVar.toFixed(1)}%`,
    });
  }

  // 2. Variación de ingresos
  const incomeVar = calculateVariationPercent(current.income, previous.income);
  if (incomeVar > 5) {
    insights.push({
      id: 'income-up',
      type: 'success',
      title: 'Ingresos en crecimiento',
      description: `Tus ingresos aumentaron ${incomeVar.toFixed(1)}% este mes. ¡Sigue así!`,
      metric: `+${incomeVar.toFixed(1)}%`,
    });
  } else if (incomeVar < -10) {
    insights.push({
      id: 'income-down',
      type: 'error',
      title: 'Ingresos reducidos',
      description: `Tus ingresos cayeron ${Math.abs(incomeVar).toFixed(1)}% respecto al mes anterior. Considera diversificar tus fuentes.`,
      metric: `${incomeVar.toFixed(1)}%`,
    });
  }

  // 3. Tasa de ahorro
  if (current.income > 0) {
    const savingsRate = (current.savings / current.income) * 100;
    if (savingsRate >= 20) {
      insights.push({
        id: 'savings-rate-good',
        type: 'success',
        title: 'Excelente tasa de ahorro',
        description: `Estás ahorrando el ${savingsRate.toFixed(1)}% de tus ingresos. La meta recomendada es el 20%.`,
        metric: `${savingsRate.toFixed(1)}%`,
      });
    } else if (savingsRate > 0 && savingsRate < 10) {
      insights.push({
        id: 'savings-rate-low',
        type: 'warning',
        title: 'Tasa de ahorro baja',
        description: `Solo estás ahorrando el ${savingsRate.toFixed(1)}% de tus ingresos. Intenta llegar al 20%.`,
        metric: `${savingsRate.toFixed(1)}%`,
      });
    } else if (savingsRate === 0) {
      insights.push({
        id: 'no-savings',
        type: 'error',
        title: 'Sin ahorros este mes',
        description: 'No registraste ahorros este mes. Considera apartar algo aunque sea pequeño.',
      });
    }
  }

  // 4. Balance
  if (current.balance < 0) {
    insights.push({
      id: 'negative-balance',
      type: 'error',
      title: 'Balance negativo',
      description: `Tus gastos superan tus ingresos por ${formatCurrency(Math.abs(current.balance), currency)} este mes. Revisa tus prioridades.`,
      metric: formatCurrency(current.balance, currency),
    });
  }

  // 5. Comparativa semestral
  if (historicalData.length >= 6) {
    const recentAvgExpenses = historicalData.slice(-3).reduce((s, m) => s + m.expenses, 0) / 3;
    const olderAvgExpenses = historicalData.slice(0, 3).reduce((s, m) => s + m.expenses, 0) / 3;
    const semiannualVar = calculateVariationPercent(recentAvgExpenses, olderAvgExpenses);

    insights.push({
      id: 'semiannual',
      type: semiannualVar > 0 ? 'warning' : 'info',
      title: 'Tendencia semestral',
      description: semiannualVar > 0
        ? `En los últimos 3 meses gastas ${semiannualVar.toFixed(1)}% más que al inicio del semestre.`
        : `En los últimos 3 meses gastas ${Math.abs(semiannualVar).toFixed(1)}% menos que al inicio del semestre. ¡Bien!`,
      metric: `${semiannualVar > 0 ? '+' : ''}${semiannualVar.toFixed(1)}%`,
    });
  }

  return insights;
}
