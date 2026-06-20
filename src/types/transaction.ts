export type TransactionType = 'income' | 'expense';

export interface Income {
  id?: number;
  userId: number;
  date: Date;
  category: string;
  description: string;
  amount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Expense {
  id?: number;
  userId: number;
  date: Date;
  category: string;
  description: string;
  amount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TransactionFormData {
  date: string;
  category: string;
  description: string;
  amount: number;
}

export interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  category?: string;
  minAmount?: number;
  maxAmount?: number;
}
