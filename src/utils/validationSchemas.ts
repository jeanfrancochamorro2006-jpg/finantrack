import { z } from 'zod';

// ─── Auth ───────────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es requerido')
    .email('Ingresa un correo válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .min(2, 'El nombre debe tener al menos 2 caracteres')
      .max(50, 'El nombre no puede superar 50 caracteres'),
    email: z
      .string()
      .min(1, 'El correo es requerido')
      .email('Ingresa un correo válido'),
    password: z
      .string()
      .min(6, 'La contraseña debe tener al menos 6 caracteres')
      .max(100, 'La contraseña no puede superar 100 caracteres'),
    confirmPassword: z.string().min(1, 'Confirma tu contraseña'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

// ─── Transacciones ──────────────────────────────────────────────────────────

export const transactionSchema = z.object({
  date: z.string().min(1, 'La fecha es requerida'),
  category: z.string().min(1, 'La categoría es requerida'),
  description: z
    .string()
    .min(1, 'La descripción es requerida')
    .max(200, 'Máximo 200 caracteres'),
  amount: z
    .number({ invalid_type_error: 'Ingresa un monto válido' })
    .positive('El monto debe ser mayor a 0')
    .max(999999999, 'El monto es demasiado grande'),
});

// ─── Ahorros ────────────────────────────────────────────────────────────────

export const savingSchema = z.object({
  date: z.string().min(1, 'La fecha es requerida'),
  type: z.enum(['monthly', 'emergency', 'reserve'], {
    required_error: 'Selecciona un tipo de ahorro',
  }),
  description: z
    .string()
    .min(1, 'La descripción es requerida')
    .max(200, 'Máximo 200 caracteres'),
  amount: z
    .number({ invalid_type_error: 'Ingresa un monto válido' })
    .positive('El monto debe ser mayor a 0'),
});

// ─── Metas ──────────────────────────────────────────────────────────────────

export const goalSchema = z.object({
  name: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(100, 'Máximo 100 caracteres'),
  targetAmount: z
    .number({ invalid_type_error: 'Ingresa un monto válido' })
    .positive('El monto objetivo debe ser mayor a 0'),
  currentAmount: z
    .number({ invalid_type_error: 'Ingresa un monto válido' })
    .min(0, 'El monto no puede ser negativo'),
  targetDate: z.string().min(1, 'La fecha objetivo es requerida'),
  description: z.string().max(300, 'Máximo 300 caracteres').optional().or(z.literal('')),
  status: z.enum(['active', 'completed', 'paused']),
});

// ─── Categorías ─────────────────────────────────────────────────────────────

export const categorySchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre es requerido')
    .max(50, 'Máximo 50 caracteres'),
  type: z.enum(['income', 'expense']),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Color hexadecimal inválido'),
  icon: z.string().min(1, 'Selecciona un ícono'),
});

// ─── Tipos inferidos ─────────────────────────────────────────────────────────

export type LoginSchema = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;
export type TransactionSchema = z.infer<typeof transactionSchema>;
export type SavingSchema = z.infer<typeof savingSchema>;
export type GoalSchema = z.infer<typeof goalSchema>;
export type CategorySchema = z.infer<typeof categorySchema>;
