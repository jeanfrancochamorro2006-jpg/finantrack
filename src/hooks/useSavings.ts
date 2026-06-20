'use client';

import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '@/db';
import type { Saving } from '@/types/saving';
import { useAuth } from './useAuth';

export function useSavings() {
  const { user } = useAuth();

  const savings = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      return db.savings
        .where('userId')
        .equals(user.id)
        .reverse()
        .sortBy('date');
    },
    [user?.id],
    []
  );

  const addSaving = useCallback(
    async (data: Omit<Saving, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
      if (!user?.id) throw new Error('Sin sesión');
      const now = new Date();
      await db.savings.add({ ...data, userId: user.id, createdAt: now, updatedAt: now });
    },
    [user?.id]
  );

  const updateSaving = useCallback(
    async (id: number, data: Partial<Omit<Saving, 'id' | 'userId' | 'createdAt'>>) => {
      await db.savings.update(id, { ...data, updatedAt: new Date() });
    },
    []
  );

  const deleteSaving = useCallback(async (id: number) => {
    await db.savings.delete(id);
  }, []);

  const total = savings?.reduce((sum, s) => sum + s.amount, 0) ?? 0;

  return { savings: savings ?? [], addSaving, updateSaving, deleteSaving, total };
}
