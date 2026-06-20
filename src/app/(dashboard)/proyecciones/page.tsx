'use client';

import React, { useState, useMemo } from 'react';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuth } from '@/hooks/useAuth';
import { useGoals } from '@/hooks/useGoals';
import { calculateProjection, monthsToGoalInScenario } from '@/features/projections/ProjectionEngine';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/formatters';
import {
  type Scenario,
  type ProjectionPeriod,
  SCENARIO_LABELS,
  PERIOD_LABELS,
} from '@/types/projection';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';

const SCENARIOS: Scenario[] = ['conservative', 'current', 'optimistic'];
const PERIODS: ProjectionPeriod[] = ['6m', '1y', '3y', '5y', '10y'];

const SCENARIO_COLORS: Record<Scenario, string> = {
  conservative: '#F59E0B',
  current: '#2563EB',
  optimistic: '#22C55E',
};

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-3 shadow-lg">
        <p className="text-xs font-semibold text-[#374151] mb-2">{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.name} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

export default function ProyeccionesPage() {
  const { user } = useAuth();
  const { totalIncome, totalExpenses, totalSavings, balance, historicalData } = useDashboard();
  const { activeGoals } = useGoals();
  const [selectedPeriod, setSelectedPeriod] = useState<ProjectionPeriod>('1y');
  const [showScenarios, setShowScenarios] = useState<Record<Scenario, boolean>>({
    conservative: true,
    current: true,
    optimistic: true,
  });

  const currency = user?.currency ?? 'USD';

  // Promedios basados en datos históricos o del mes actual
  const avgIncome = historicalData.length > 0
    ? historicalData.reduce((s, m) => s + m.income, 0) / historicalData.length
    : totalIncome;
  const avgExpenses = historicalData.length > 0
    ? historicalData.reduce((s, m) => s + m.expenses, 0) / historicalData.length
    : totalExpenses;
  const avgSavings = historicalData.length > 0
    ? historicalData.reduce((s, m) => s + m.savings, 0) / historicalData.length
    : totalSavings;

  const projections = useMemo(() => {
    return SCENARIOS.map((scenario) =>
      calculateProjection(
        { avgMonthlyIncome: avgIncome, avgMonthlyExpenses: avgExpenses, avgMonthlySavings: avgSavings, currentBalance: balance },
        scenario,
        selectedPeriod
      )
    );
  }, [avgIncome, avgExpenses, avgSavings, balance, selectedPeriod]);

  // Combinar datos para el gráfico
  const chartData = useMemo(() => {
    if (projections[0].points.length === 0) return [];
    return projections[0].points.map((point, i) => ({
      label: point.label,
      [SCENARIO_LABELS.conservative]: projections[0].points[i].balance,
      [SCENARIO_LABELS.current]: projections[1].points[i].balance,
      [SCENARIO_LABELS.optimistic]: projections[2].points[i].balance,
    }));
  }, [projections]);

  return (
    <div className="space-y-6">
      {/* Controles */}
      <Card padding="md">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          {/* Período */}
          <div>
            <p className="text-xs text-[#6B7280] mb-2 font-medium">Período de proyección</p>
            <div className="flex gap-1.5 flex-wrap">
              {PERIODS.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPeriod(p)}
                  className={[
                    'px-3 py-1.5 rounded-[6px] text-xs font-medium transition-colors',
                    selectedPeriod === p
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]',
                  ].join(' ')}
                >
                  {PERIOD_LABELS[p]}
                </button>
              ))}
            </div>
          </div>

          {/* Escenarios toggle */}
          <div>
            <p className="text-xs text-[#6B7280] mb-2 font-medium">Escenarios</p>
            <div className="flex gap-1.5 flex-wrap">
              {SCENARIOS.map((s) => (
                <button
                  key={s}
                  onClick={() => setShowScenarios((prev) => ({ ...prev, [s]: !prev[s] }))}
                  className={[
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-xs font-medium transition-all border',
                    showScenarios[s]
                      ? 'border-current text-white'
                      : 'border-[#E5E7EB] text-[#9CA3AF] bg-white',
                  ].join(' ')}
                  style={showScenarios[s] ? { backgroundColor: SCENARIO_COLORS[s], borderColor: SCENARIO_COLORS[s] } : {}}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: SCENARIO_COLORS[s] }} />
                  {SCENARIO_LABELS[s]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Gráfico */}
      <Card padding="md">
        <CardHeader>
          <CardTitle>Balance proyectado — {PERIOD_LABELS[selectedPeriod]}</CardTitle>
        </CardHeader>
        <CardContent>
          {avgIncome === 0 && avgExpenses === 0 ? (
            <div className="flex items-center justify-center h-[250px] text-sm text-[#9CA3AF]">
              Agrega transacciones para generar proyecciones
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={0} stroke="#E5E7EB" strokeDasharray="4 4" />
                {SCENARIOS.map((s) =>
                  showScenarios[s] ? (
                    <Line
                      key={s}
                      type="monotone"
                      dataKey={SCENARIO_LABELS[s]}
                      stroke={SCENARIO_COLORS[s]}
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4 }}
                    />
                  ) : null
                )}
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      {/* Resumen por escenario */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SCENARIOS.map((s, i) => (
          <Card key={s} padding="md">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: SCENARIO_COLORS[s] }} />
              <h3 className="text-sm font-semibold text-[#111827]">{SCENARIO_LABELS[s]}</h3>
            </div>
            <p className="text-xs text-[#9CA3AF] mb-1">Balance final estimado</p>
            <p className="text-xl font-bold text-[#111827]">
              {formatCurrency(projections[i].finalBalance, currency)}
            </p>
            <div className="mt-3 pt-3 border-t border-[#F3F4F6] space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-[#9CA3AF]">Ingresos totales</span>
                <span className="text-[#22C55E] font-medium">{formatCurrency(projections[i].totalIncome, currency)}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-[#9CA3AF]">Gastos totales</span>
                <span className="text-[#EF4444] font-medium">{formatCurrency(projections[i].totalExpenses, currency)}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Metas en cada escenario */}
      {activeGoals.length > 0 && (
        <Card padding="md">
          <CardHeader>
            <CardTitle>Tiempo para alcanzar metas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeGoals.map((goal) => (
                <div key={goal.id} className="flex items-center justify-between flex-wrap gap-2">
                  <p className="text-sm font-medium text-[#374151]">{goal.name}</p>
                  <div className="flex gap-3 flex-wrap">
                    {SCENARIOS.map((s) => {
                      const months = monthsToGoalInScenario(goal.targetAmount, goal.currentAmount, avgSavings, s);
                      return (
                        <div key={s} className="text-center">
                          <p className="text-[10px] text-[#9CA3AF]">{SCENARIO_LABELS[s]}</p>
                          <p className="text-sm font-semibold" style={{ color: SCENARIO_COLORS[s] }}>
                            {months === null ? '∞' : months === 0 ? '✓' : `${months}m`}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
