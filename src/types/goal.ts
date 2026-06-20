export type GoalStatus = 'active' | 'completed' | 'paused';

export interface Goal {
  id?: number;
  userId: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  description: string;
  status: GoalStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface GoalFormData {
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  description: string;
  status: GoalStatus;
}
