'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthShell } from '@/components/auth/AuthShell';
import { loginSchema, type LoginSchema } from '@/utils/validationSchemas';

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    try {
      await login(data.email, data.password);
      router.replace('/dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al iniciar sesión');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <Input
        label="Email"
        type="email"
        placeholder="tu@correo.com"
        autoComplete="email"
        variant="underlined"
        leftIcon={<Mail size={16} />}
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Contraseña"
        type={showPassword ? 'text' : 'password'}
        placeholder="••••••••"
        autoComplete="current-password"
        variant="underlined"
        leftIcon={<Lock size={16} />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="text-[#9CA3AF] transition-colors hover:text-[#2563EB]"
            aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        }
        error={errors.password?.message}
        {...register('password')}
      />

      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-gray-300 text-[#2563EB] focus:ring-[#2563EB]"
          />
          <span className="text-[13px] text-[#6B7280]">Mantener mi sesión</span>
        </label>
        <Link href="#" className="text-[13px] font-medium text-[#2563EB] hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button
        type="submit"
        size="lg"
        fullWidth
        isLoading={isSubmitting}
        rightIcon={<ArrowRight size={18} strokeWidth={2.5} />}
        className="h-12 rounded-[14px] border-0 bg-gradient-to-r from-[#4338CA] via-[#2563EB] to-[#06B6D4] text-[15px] font-semibold tracking-wide text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.6)] transition-all hover:brightness-110 hover:shadow-[0_16px_34px_-8px_rgba(37,99,235,0.7)]"
      >
        Iniciar sesión
      </Button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <AuthProvider>
      <AuthShell
        title="Bienvenido de nuevo"
        subtitle="Accede a tu cuenta para continuar"
        footer={
          <>
            ¿Aún no tienes cuenta?{' '}
            <Link
              href="/register"
              className="font-semibold text-[#2563EB] transition-colors hover:underline"
            >
              Crear una cuenta
            </Link>
          </>
        }
      >
        <LoginForm />
      </AuthShell>
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}
