'use client';

import React from 'react';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuth } from '@/hooks/useAuth';
import { useExpenses } from '@/hooks/useExpenses';
import { generateInsights } from '@/features/analytics/insightsEngine';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/formatters';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const INSIGHT_ICONS = {
  success: <CheckCircle2 size={16} className="text-[#22C55E]" />,
  warning: <AlertTriangle size={16} className="text-[#F59E0B]" />,
  error: <XCircle size={16} className="text-[#EF4444]" />,
  info: <Info size={16} className="text-[#2563EB]" />,
};

const INSIGHT_BG = {
  success: 'bg-[#F0FDF4] border-[#BBF7D0]',
  warning: 'bg-[#FFFBEB] border-[#FDE68A]',
  error: 'bg-[#FEF2F2] border-[#FECACA]',
  info: 'bg-[#EFF6FF] border-[#BFDBFE]',
};

const CATEGORY_COLORS = ['#2563EB', '#EF4444', '#22C55E', '#F59E0B', '#8B5CF6', '#06B6D4', '#EC4899', '#6B7280'];

export default function AnaliticaPage() {
  const { user } = useAuth();
  const { historicalData, totalIncome, totalExpenses, totalSavings } = useDashboard();
  const { expenses } = useExpenses();
  const currency = user?.currency ?? 'USD';

  const insights = generateInsights(historicalData, currency);

  // Gastos por categoría (para pie chart)
  const expensesByCategory = expenses.reduce<Record<string, number>>((acc, exp) => {
    acc[exp.category] = (acc[exp.category] ?? 0) + exp.amount;
    return acc;
  }, {});

  const pieData = Object.entries(expensesByCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Insights automáticos */}
      <div>
        <h2 className="text-sm font-semibold text-[#374151] mb-3">Insights automáticos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className={`flex items-start gap-3 p-4 rounded-[12px] border ${INSIGHT_BG[insight.type]}`}
            >
              <div className="flex-shrink-0 mt-0.5">{INSIGHT_ICONS[insight.type]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#111827]">{insight.title}</p>
                  {insight.metric && (
                    <span className="text-xs font-bold text-[#374151] flex-shrink-0 bg-white/60 px-2 py-0.5 rounded-[4px]">
                      {insight.metric}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#6B7280] mt-0.5">{insight.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Comparativa mensual */}
        <Card padding="md">
          <CardHeader>
            <CardTitle>Comparativa mensual</CardTitle>
          </CardHeader>
          <CardContent>
            {historicalData.length === 0 ? (
              <div className="flex items-center justify-center h-[200px] text-sm text-[#9CA3AF]">Sin datos</div>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={historicalData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(v: number) => formatCurrency(v, currency)} />
                  <Legend formatter={(v) => v === 'income' ? 'Ingresos' : 'Gastos'} wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="income" name="income" fill="#22C55E" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="expenses" name="expenses" fill="#EF4444" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Gastos por categoría */}
        <Card padding="md">
          <CardHeader>
            <CardTitle>Gastos por categoría</CardTitle>
          </CardHeader>
          <CardContent>
            {pieData.length === 0 ? (
              <div className="flex items-center justify-center h-[200px] text-sm text-[#9CA3AF]">Sin gastos registrados</div>
            ) : (
              <div className="flex items-center gap-4">
                <ResponsiveContainer width="50%" height={180}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={2} dataKey="value">
                      {pieData.map((_, index) => (
                        <Cell key={index} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: number) => formatCurrency(v, currency)} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2">
                  {pieData.map((item, i) => (
                    <div key={item.name} className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }} />
                        <span className="text-xs text-[#374151] truncate max-w-[80px]">{item.name}</span>
                      </div>
                      <span className="text-xs font-medium text-[#6B7280] flex-shrink-0">
                        {((item.value / expenses.reduce((s, e) => s + e.amount, 0)) * 100).toFixed(0)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Totales globales */}
      <div className="grid grid-cols-3 gap-4">
        <Card padding="md">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={15} className="text-[#22C55E]" />
            <p className="text-xs text-[#6B7280]">Total ingresos</p>
          </div>
          <p className="text-lg font-bold text-[#22C55E]">{formatCurrency(totalIncome, currency)}</p>
        </Card>
        <Card padding="md">
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown size={15} className="text-[#EF4444]" />
            <p className="text-xs text-[#6B7280]">Total gastos</p>
          </div>
          <p className="text-lg font-bold text-[#EF4444]">{formatCurrency(totalExpenses, currency)}</p>
        </Card>
        <Card padding="md">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[#2563EB] text-xs font-bold">$</span>
            <p className="text-xs text-[#6B7280]">Total ahorros</p>
          </div>
          <p className="text-lg font-bold text-[#2563EB]">{formatCurrency(totalSavings, currency)}</p>
        </Card>
      </div>
    </div>
  );
}
