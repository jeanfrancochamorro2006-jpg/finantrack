import db from '@/db';
import { hashPassword, verifyPassword, generateSessionToken } from '@/lib/crypto';
import { DEFAULT_EXPENSE_CATEGORIES, DEFAULT_INCOME_CATEGORIES } from '@/types/category';
import type { User } from '@/types/auth';

const SESSION_KEY = 'finantrack_session_token';
const SESSION_EXPIRY_DAYS = 30;

// ─── Registro ────────────────────────────────────────────────────────────────

export async function registerUser(
  username: string,
  email: string,
  password: string
): Promise<User> {
  const existing = await db.users.where('email').equals(email).first();
  if (existing) {
    throw new Error('Ya existe una cuenta con ese correo electrónico.');
  }

  const passwordHash = await hashPassword(password);
  const now = new Date();

  const userId = await db.users.add({
    email,
    username,
    passwordHash,
    currency: 'USD',
    createdAt: now,
    updatedAt: now,
  });

  // Crear categorías por defecto para el usuario
  const defaultCategories = [
    ...DEFAULT_EXPENSE_CATEGORIES,
    ...DEFAULT_INCOME_CATEGORIES,
  ].map((cat) => ({ ...cat, userId: userId as number }));

  await db.categories.bulkAdd(defaultCategories);

  const user = await db.users.get(userId as number);
  if (!user) throw new Error('Error al crear el usuario.');
  return user;
}

// ─── Login ───────────────────────────────────────────────────────────────────

export async function loginUser(
  email: string,
  password: string
): Promise<{ user: User; token: string }> {
  const user = await db.users.where('email').equals(email).first();
  if (!user) {
    throw new Error('Correo o contraseña incorrectos.');
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    throw new Error('Correo o contraseña incorrectos.');
  }

  // Crear sesión
  const token = generateSessionToken();
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + SESSION_EXPIRY_DAYS);

  await db.sessions.add({
    userId: user.id!,
    token,
    expiresAt,
    createdAt: new Date(),
  });

  // Guardar token en localStorage
  localStorage.setItem(SESSION_KEY, token);

  return { user, token };
}

// ─── Logout ──────────────────────────────────────────────────────────────────

export async function logoutUser(): Promise<void> {
  const token = localStorage.getItem(SESSION_KEY);
  if (token) {
    await db.sessions.where('token').equals(token).delete();
    localStorage.removeItem(SESSION_KEY);
  }
}

// ─── Sesión persistida ───────────────────────────────────────────────────────

export async function getPersistedSession(): Promise<User | null> {
  const token = localStorage.getItem(SESSION_KEY);
  if (!token) return null;

  const session = await db.sessions.where('token').equals(token).first();
  if (!session) return null;

  // Verificar expiración
  if (new Date() > session.expiresAt) {
    await db.sessions.where('token').equals(token).delete();
    localStorage.removeItem(SESSION_KEY);
    return null;
  }

  const user = await db.users.get(session.userId);
  return user || null;
}
