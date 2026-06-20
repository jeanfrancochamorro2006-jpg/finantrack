export type SavingType = 'monthly' | 'emergency' | 'reserve';

export interface Saving {
  id?: number;
  userId: number;
  date: Date;
  type: SavingType;
  description: string;
  amount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavingFormData {
  date: string;
  type: SavingType;
  description: string;
  amount: number;
}

export const SAVING_TYPE_LABELS: Record<SavingType, string> = {
  monthly: 'Ahorro Mensual',
  emergency: 'Fondo de Emergencia',
  reserve: 'Reserva',
};
