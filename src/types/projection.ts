export type Scenario = 'conservative' | 'current' | 'optimistic';
export type ProjectionPeriod = '6m' | '1y' | '3y' | '5y' | '10y';

export interface ProjectionPoint {
  label: string;
  balance: number;
  income: number;
  expenses: number;
  savings: number;
}

export interface ProjectionResult {
  scenario: Scenario;
  period: ProjectionPeriod;
  points: ProjectionPoint[];
  finalBalance: number;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
}

export interface ScenarioFactors {
  income: number;
  expense: number;
  savings: number;
}

export const SCENARIO_FACTORS: Record<Scenario, ScenarioFactors> = {
  conservative: { income: 0.9, expense: 1.1, savings: 0.8 },
  current: { income: 1.0, expense: 1.0, savings: 1.0 },
  optimistic: { income: 1.1, expense: 0.9, savings: 1.2 },
};

export const SCENARIO_LABELS: Record<Scenario, string> = {
  conservative: 'Conservador',
  current: 'Actual',
  optimistic: 'Optimista',
};

export const PERIOD_LABELS: Record<ProjectionPeriod, string> = {
  '6m': '6 Meses',
  '1y': '1 Año',
  '3y': '3 Años',
  '5y': '5 Años',
  '10y': '10 Años',
};

export const PERIOD_MONTHS: Record<ProjectionPeriod, number> = {
  '6m': 6,
  '1y': 12,
  '3y': 36,
  '5y': 60,
  '10y': 120,
};
