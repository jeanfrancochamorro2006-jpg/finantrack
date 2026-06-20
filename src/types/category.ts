export interface Category {
  id?: number;
  userId: number;
  type: 'income' | 'expense';
  name: string;
  color: string;
  icon: string;
}

export const DEFAULT_EXPENSE_CATEGORIES: Omit<Category, 'id' | 'userId'>[] = [
  { type: 'expense', name: 'Alimentación', color: '#EF4444', icon: 'UtensilsCrossed' },
  { type: 'expense', name: 'Transporte', color: '#F59E0B', icon: 'Car' },
  { type: 'expense', name: 'Salud', color: '#22C55E', icon: 'Heart' },
  { type: 'expense', name: 'Educación', color: '#2563EB', icon: 'BookOpen' },
  { type: 'expense', name: 'Vivienda', color: '#8B5CF6', icon: 'Home' },
  { type: 'expense', name: 'Servicios', color: '#06B6D4', icon: 'Zap' },
  { type: 'expense', name: 'Entretenimiento', color: '#EC4899', icon: 'Music' },
  { type: 'expense', name: 'Otros', color: '#6B7280', icon: 'MoreHorizontal' },
];

export const DEFAULT_INCOME_CATEGORIES: Omit<Category, 'id' | 'userId'>[] = [
  { type: 'income', name: 'Salario', color: '#22C55E', icon: 'Briefcase' },
  { type: 'income', name: 'Freelance', color: '#2563EB', icon: 'Laptop' },
  { type: 'income', name: 'Inversiones', color: '#F59E0B', icon: 'TrendingUp' },
  { type: 'income', name: 'Negocio', color: '#8B5CF6', icon: 'Store' },
  { type: 'income', name: 'Otros', color: '#6B7280', icon: 'MoreHorizontal' },
];
