'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '@/db';
import type { Income, TransactionFilters } from '@/types/transaction';
import { useAuth } from './useAuth';

export function useIncome(filters?: TransactionFilters) {
  const { user } = useAuth();

  const incomes = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      let query = db.incomes.where('userId').equals(user.id);
      const all = await query.reverse().sortBy('date');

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

  const addIncome = useCallback(
    async (data: Omit<Income, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
      if (!user?.id) throw new Error('Sin sesión');
      const now = new Date();
      await db.incomes.add({
        ...data,
        userId: user.id,
        createdAt: now,
        updatedAt: now,
      });
    },
    [user?.id]
  );

  const updateIncome = useCallback(
    async (id: number, data: Partial<Omit<Income, 'id' | 'userId' | 'createdAt'>>) => {
      await db.incomes.update(id, { ...data, updatedAt: new Date() });
    },
    []
  );

  const deleteIncome = useCallback(async (id: number) => {
    await db.incomes.delete(id);
  }, []);

  const total = incomes?.reduce((sum, i) => sum + i.amount, 0) ?? 0;

  return { incomes: incomes ?? [], addIncome, updateIncome, deleteIncome, total };
}
