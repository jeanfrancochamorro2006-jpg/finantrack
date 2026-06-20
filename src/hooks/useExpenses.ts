'use client';

import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '@/db';
import type { Expense, TransactionFilters } from '@/types/transaction';
import { useAuth } from './useAuth';

export function useExpenses(filters?: TransactionFilters) {
  const { user } = useAuth();

  const expenses = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      const all = await db.expenses
        .where('userId')
        .equals(user.id)
        .reverse()
        .sortBy('date');

      return all.filter((item) => {
        if (filters?.startDate && new Date(item.date) < new Date(filters.startDate)) return false;
        if (filters?.endDate && new Date(item.date) > new Date(filters.endDate)) return false;
        if (filters?.category && item.category !== filters.category) return false;
        if (filters?.minAmount && item.amount < filters.minAmount) return false;
        if (filters?.maxAmount && item.amount > filters.maxAmount) return false;
        return true;
      });
    },
    [user?.id, filters?.startDate, filters?.endDate, filters?.category],
    []
  );

  const addExpense = useCallback(
    async (data: Omit<Expense, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
      if (!user?.id) throw new Error('Sin sesión');
      const now = new Date();
      await db.expenses.add({
        ...data,
        userId: user.id,
        createdAt: now,
        updatedAt: now,
      });
    },
    [user?.id]
  );

  const updateExpense = useCallback(
    async (id: number, data: Partial<Omit<Expense, 'id' | 'userId' | 'createdAt'>>) => {
      await db.expenses.update(id, { ...data, updatedAt: new Date() });
    },
    []
  );

  const deleteExpense = useCallback(async (id: number) => {
    await db.expenses.delete(id);
  }, []);

  const total = expenses?.reduce((sum, e) => sum + e.amount, 0) ?? 0;

  return { expenses: expenses ?? [], addExpense, updateExpense, deleteExpense, total };
}
