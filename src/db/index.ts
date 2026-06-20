import Dexie, { type EntityTable } from 'dexie';
import type { User, Session } from '@/types/auth';
import type { Income, Expense } from '@/types/transaction';
import type { Saving } from '@/types/saving';
import type { Goal } from '@/types/goal';
import type { Category } from '@/types/category';

class FinanTrackDB extends Dexie {
  users!: EntityTable<User, 'id'>;
  sessions!: EntityTable<Session, 'id'>;
  incomes!: EntityTable<Income, 'id'>;
  expenses!: EntityTable<Expense, 'id'>;
  savings!: EntityTable<Saving, 'id'>;
  goals!: EntityTable<Goal, 'id'>;
  categories!: EntityTable<Category, 'id'>;

  constructor() {
    super('finantrack-db');

    this.version(1).stores({
      users: '++id, &email, username',
      sessions: '++id, userId, token, expiresAt',
      incomes: '++id, userId, date, category',
      expenses: '++id, userId, date, category',
      savings: '++id, userId, date, type',
      goals: '++id, userId, status',
      categories: '++id, userId, type, name',
    });
  }
}

// Singleton: una sola instancia en toda la app
const db = new FinanTrackDB();

export default db;
export type { FinanTrackDB };
