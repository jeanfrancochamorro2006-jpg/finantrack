'use client';

import { useCallback } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '@/db';
import type { Goal } from '@/types/goal';
import { useAuth } from './useAuth';

export function useGoals() {
  const { user } = useAuth();

  const goals = useLiveQuery(
    async () => {
      if (!user?.id) return [];
      return db.goals.where('userId').equals(user.id).sortBy('createdAt');
    },
    [user?.id],
    []
  );

  const addGoal = useCallback(
    async (data: Omit<Goal, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
      if (!user?.id) throw new Error('Sin sesión');
      const now = new Date();
      await db.goals.add({ ...data, userId: user.id, createdAt: now, updatedAt: now });
    },
    [user?.id]
  );

  const updateGoal = useCallback(
    async (id: number, data: Partial<Omit<Goal, 'id' | 'userId' | 'createdAt'>>) => {
      await db.goals.update(id, { ...data, updatedAt: new Date() });
    },
    []
  );

  const deleteGoal = useCallback(async (id: number) => {
    await db.goals.delete(id);
  }, []);

  const activeGoals = goals?.filter((g) => g.status === 'active') ?? [];

  return { goals: goals ?? [], activeGoals, addGoal, updateGoal, deleteGoal };
}
