'use client';

import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Wallet,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuth } from '@/hooks/useAuth';
import { formatCurrency } from '@/lib/formatters';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { calculateGoalProgress } from '@/utils/financialUtils';
import { formatRelativeDate } from '@/lib/formatters';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface KPICardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  iconBg: string;
  trend?: { value: string; positive: boolean } | null;
}

function KPICard({ title, value, icon, iconBg, trend }: KPICardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-[#6B7280] font-medium mb-1">{title}</p>
          <p className="text-2xl font-bold text-[#111827] tracking-tight">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-1.5">
              {trend.positive ? (
                <ArrowUpRight size={13} className="text-[#22C55E]" />
              ) : (
                <ArrowDownRight size={13} className="text-[#EF4444]" />
              )}
              <span className={`text-xs font-medium ${trend.positive ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                {trend.value} vs mes anterior
              </span>
            </div>
          )}
        </div>
        <div className={`p-2.5 rounded-[10px] ${iconBg}`}>{icon}</div>
      </div>
    </Card>
  );
}

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E5E7EB] rounded-[10px] p-3 shadow-[0_4px_16px_0_rgb(0_0_0/0.1)]">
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

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    totalIncome,
    totalExpenses,
    totalSavings,
    balance,
    activeGoals,
    recentActivity,
    historicalData,
  } = useDashboard();

  const currency = user?.currency ?? 'USD';

  const kpis: KPICardProps[] = [
    {
      title: 'Ingresos del mes',
      value: formatCurrency(totalIncome, currency),
      icon: <TrendingUp size={18} className="text-[#22C55E]" />,
      iconBg: 'bg-[#F0FDF4]',
      trend: null,
    },
    {
      title: 'Gastos del mes',
      value: formatCurrency(totalExpenses, currency),
      icon: <TrendingDown size={18} className="text-[#EF4444]" />,
      iconBg: 'bg-[#FEF2F2]',
      trend: null,
    },
    {
      title: 'Ahorros del mes',
      value: formatCurrency(totalSavings, currency),
      icon: <PiggyBank size={18} className="text-[#2563EB]" />,
      iconBg: 'bg-[#EFF6FF]',
      trend: null,
    },
    {
      title: 'Balance actual',
      value: formatCurrency(balance, currency),
      icon: <Wallet size={18} className={balance >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'} />,
      iconBg: balance >= 0 ? 'bg-[#F0FDF4]' : 'bg-[#FEF2F2]',
      trend: null,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Saludo */}
      <div>
        <h2 className="text-lg font-bold text-[#111827]">
          Buenos días, {user?.username?.split(' ')[0]} 👋
        </h2>
        <p className="text-sm text-[#6B7280] mt-0.5">
          Aquí está el resumen financiero de este mes.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Gráfico + Metas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Gráfico overview */}
        <Card className="lg:col-span-2" padding="md">
          <CardHeader>
            <CardTitle>Resumen de 6 meses</CardTitle>
          </CardHeader>
          <CardContent>
            {historicalData.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={historicalData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    formatter={(value) =>
                      value === 'income' ? 'Ingresos' : value === 'expenses' ? 'Gastos' : 'Ahorros'
                    }
                    wrapperStyle={{ fontSize: 12 }}
                  />
                  <Area type="monotone" dataKey="income" name="income" stroke="#22C55E" strokeWidth={2} fill="url(#incomeGradient)" />
                  <Area type="monotone" dataKey="expenses" name="expenses" stroke="#EF4444" strokeWidth={2} fill="url(#expenseGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[220px] text-sm text-[#9CA3AF]">
                Agrega transacciones para ver el gráfico
              </div>
            )}
          </CardContent>
        </Card>

        {/* Metas activas */}
        <Card padding="md">
          <CardHeader>
            <CardTitle>Metas activas</CardTitle>
            <Badge variant="primary">{activeGoals.length}</Badge>
          </CardHeader>
          <CardContent>
            {activeGoals.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[180px] text-center">
                <Target size={28} className="text-[#E5E7EB] mb-2" />
                <p className="text-xs text-[#9CA3AF]">No hay metas activas</p>
              </div>
            ) : (
              <ul className="space-y-4">
                {activeGoals.slice(0, 4).map((goal) => {
                  const progress = calculateGoalProgress(goal.currentAmount, goal.targetAmount);
                  return (
                    <li key={goal.id}>
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs font-medium text-[#374151] truncate max-w-[120px]">
                          {goal.name}
                        </p>
                        <span className="text-xs text-[#6B7280]">
                          {progress.toFixed(0)}%
                        </span>
                      </div>
                      <ProgressBar
                        value={progress}
                        size="sm"
                        color={progress >= 100 ? 'success' : progress > 50 ? 'primary' : 'warning'}
                      />
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Actividad reciente */}
      <Card padding="md">
        <CardHeader>
          <CardTitle>Actividad reciente</CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-[#9CA3AF] text-center py-8">
              No hay transacciones registradas aún
            </p>
          ) : (
            <ul className="divide-y divide-[#F3F4F6]">
              {recentActivity.map((item) => (
                <li
                  key={`${item.type}-${item.id}`}
                  className="flex items-center justify-between py-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-[8px] flex items-center justify-center ${
                        item.type === 'income'
                          ? 'bg-[#F0FDF4]'
                          : 'bg-[#FEF2F2]'
                      }`}
                    >
                      {item.type === 'income' ? (
                        <TrendingUp size={14} className="text-[#22C55E]" />
                      ) : (
                        <TrendingDown size={14} className="text-[#EF4444]" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#374151]">
                        {item.description}
                      </p>
                      <p className="text-[11px] text-[#9CA3AF]">
                        {item.category} · {formatRelativeDate(item.date)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-semibold ${
                      item.type === 'income'
                        ? 'text-[#22C55E]'
                        : 'text-[#EF4444]'
                    }`}
                  >
                    {item.type === 'income' ? '+' : '-'}
                    {formatCurrency(item.amount, currency)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
