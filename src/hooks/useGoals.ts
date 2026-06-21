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

  /**
   * Aporta (o retira, con monto negativo) dinero a una meta desde los ahorros.
   * Ajusta el estado automáticamente: 'completed' al alcanzar el objetivo.
   */
  const contribute = useCallback(async (goal: Goal, amount: number) => {
    if (!goal.id) return;
    const currentAmount = Math.max(0, goal.currentAmount + amount);
    let status = goal.status;
    if (currentAmount >= goal.targetAmount) status = 'completed';
    else if (goal.status === 'completed') status = 'active';
    await db.goals.update(goal.id, { currentAmount, status, updatedAt: new Date() });
  }, []);

  const activeGoals = goals?.filter((g) => g.status === 'active') ?? [];
  // Dinero de ahorros ya comprometido en metas (suma de lo alcanzado)
  const totalAllocated = goals?.reduce((s, g) => s + (g.currentAmount || 0), 0) ?? 0;

  return { goals: goals ?? [], activeGoals, totalAllocated, addGoal, updateGoal, deleteGoal, contribute };
}
