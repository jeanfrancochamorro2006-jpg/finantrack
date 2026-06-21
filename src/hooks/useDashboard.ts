'use client';

import { useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '@/db';
import { useAuth } from './useAuth';
import { startOfMonth, endOfMonth, subMonths, format } from 'date-fns';
import { es } from 'date-fns/locale';

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  balance: number;
}

export function useDashboard() {
  const { user } = useAuth();
  const now = new Date();
  const thisMonthStart = startOfMonth(now);
  const thisMonthEnd = endOfMonth(now);
  const lastMonthStart = startOfMonth(subMonths(now, 1));
  const lastMonthEnd = endOfMonth(subMonths(now, 1));

  // Ingresos del mes actual
  const currentIncomes = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      const all = await db.incomes.where('userId').equals(user.id).toArray();
      return all.filter((i) => new Date(i.date) >= thisMonthStart && new Date(i.date) <= thisMonthEnd);
    },
    [user?.id],
    []
  );

  // Gastos del mes actual
  const currentExpenses = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      const all = await db.expenses.where('userId').equals(user.id).toArray();
      return all.filter((e) => new Date(e.date) >= thisMonthStart && new Date(e.date) <= thisMonthEnd);
    },
    [user?.id],
    []
  );

  // Ahorros del mes actual
  const currentSavings = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      const all = await db.savings.where('userId').equals(user.id).toArray();
      return all.filter((s) => new Date(s.date) >= thisMonthStart && new Date(s.date) <= thisMonthEnd);
    },
    [user?.id],
    []
  );

  // Metas activas
  const activeGoals = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      return db.goals.where('userId').equals(user.id).filter(g => g.status === 'active').toArray();
    },
    [user?.id],
    []
  );

  // Actividad reciente (últimas 5 transacciones combinadas)
  const recentActivity = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      const incomes = await db.incomes.where('userId').equals(user.id).reverse().limit(10).sortBy('date');
      const expenses = await db.expenses.where('userId').equals(user.id).reverse().limit(10).sortBy('date');
      const combined = [
        ...incomes.map((i) => ({ ...i, type: 'income' as const })),
        ...expenses.map((e) => ({ ...e, type: 'expense' as const })),
      ];
      return combined
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 8);
    },
    [user?.id],
    []
  );

  // Datos históricos de los últimos 6 meses para el gráfico
  const historicalData = useLiveQuery(
    async (): Promise<MonthlyData[]> => {
      if (!user?.id) return [];
      const months: MonthlyData[] = [];
      for (let i = 5; i >= 0; i--) {
        const start = startOfMonth(subMonths(now, i));
        const end = endOfMonth(subMonths(now, i));
        const label = format(start, 'MMM', { locale: es });

        const incomes = await db.incomes.where('userId').equals(user.id).toArray();
        const expenses = await db.expenses.where('userId').equals(user.id).toArray();
        const savings = await db.savings.where('userId').equals(user.id).toArray();

        const inc = incomes.filter(x => new Date(x.date) >= start && new Date(x.date) <= end).reduce((s, x) => s + x.amount, 0);
        const exp = expenses.filter(x => new Date(x.date) >= start && new Date(x.date) <= end).reduce((s, x) => s + x.amount, 0);
        const sav = savings.filter(x => new Date(x.date) >= start && new Date(x.date) <= end).reduce((s, x) => s + x.amount, 0);

        // El ahorro sale del dinero disponible → se descuenta del balance
        months.push({ month: label, income: inc, expenses: exp, savings: sav, balance: inc - exp - sav });
      }
      return months;
    },
    [user?.id],
    []
  );

  const totalIncome = useMemo(() => currentIncomes?.reduce((s, i) => s + i.amount, 0) ?? 0, [currentIncomes]);
  const totalExpenses = useMemo(() => currentExpenses?.reduce((s, e) => s + e.amount, 0) ?? 0, [currentExpenses]);
  const totalSavings = useMemo(() => currentSavings?.reduce((s, sv) => s + sv.amount, 0) ?? 0, [currentSavings]);
  // Dinero disponible: lo que queda tras gastar Y apartar el ahorro del mes
  const balance = totalIncome - totalExpenses - totalSavings;

  return {
    totalIncome,
    totalExpenses,
    totalSavings,
    balance,
    activeGoals: activeGoals ?? [],
    recentActivity: recentActivity ?? [],
    historicalData: historicalData ?? [],
  };
}
