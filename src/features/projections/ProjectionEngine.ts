import type {
  Scenario,
  ProjectionPeriod,
  ProjectionResult,
  ProjectionPoint,
} from '@/types/projection';
import { SCENARIO_FACTORS, PERIOD_MONTHS } from '@/types/projection';
import { addMonths, format } from 'date-fns';
import { es } from 'date-fns/locale';

interface ProjectionInput {
  avgMonthlyIncome: number;
  avgMonthlyExpenses: number;
  avgMonthlySavings: number;
  currentBalance: number;
}

/**
 * Motor de simulación financiera.
 * Proyecta balance, ingresos, gastos y ahorros mes a mes.
 */
export function calculateProjection(
  input: ProjectionInput,
  scenario: Scenario,
  period: ProjectionPeriod
): ProjectionResult {
  const factors = SCENARIO_FACTORS[scenario];
  const months = PERIOD_MONTHS[period];

  const monthlyIncome = input.avgMonthlyIncome * factors.income;
  const monthlyExpenses = input.avgMonthlyExpenses * factors.expense;
  const monthlySavings = input.avgMonthlySavings * factors.savings;

  const points: ProjectionPoint[] = [];
  let cumulativeBalance = input.currentBalance;
  let totalIncome = 0;
  let totalExpenses = 0;
  let totalSavings = 0;

  // Para períodos largos, agrupar por año para reducir puntos en el gráfico
  const groupByYear = months > 12;
  const step = groupByYear ? 12 : 1;

  for (let i = step; i <= months; i += step) {
    const date = addMonths(new Date(), i);
    const label = groupByYear
      ? format(date, 'yyyy')
      : format(date, 'MMM yy', { locale: es });

    const periodIncome = monthlyIncome * step;
    const periodExpenses = monthlyExpenses * step;
    const periodSavings = monthlySavings * step;
    const periodBalance = (monthlyIncome - monthlyExpenses) * step;

    cumulativeBalance += periodBalance;
    totalIncome += periodIncome;
    totalExpenses += periodExpenses;
    totalSavings += periodSavings;

    points.push({
      label,
      balance: Math.round(cumulativeBalance * 100) / 100,
      income: Math.round(periodIncome * 100) / 100,
      expenses: Math.round(periodExpenses * 100) / 100,
      savings: Math.round(periodSavings * 100) / 100,
    });
  }

  return {
    scenario,
    period,
    points,
    finalBalance: cumulativeBalance,
    totalIncome,
    totalExpenses,
    totalSavings,
  };
}

/**
 * Calcula los meses necesarios para alcanzar una meta dado un escenario.
 */
export function monthsToGoalInScenario(
  targetAmount: number,
  currentAmount: number,
  avgMonthlySavings: number,
  scenario: Scenario
): number | null {
  const factors = SCENARIO_FACTORS[scenario];
  const adjustedSavings = avgMonthlySavings * factors.savings;
  const remaining = targetAmount - currentAmount;
  if (remaining <= 0) return 0;
  if (adjustedSavings <= 0) return null;
  return Math.ceil(remaining / adjustedSavings);
}
