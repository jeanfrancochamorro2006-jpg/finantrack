'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { toast, Toaster } from 'sonner';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthShell } from '@/components/auth/AuthShell';
import { registerSchema, type RegisterSchema } from '@/utils/validationSchemas';

function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { register: authRegister } = useAuth();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterSchema) => {
    try {
      await authRegister(data.username, data.email, data.password);
      toast.success('¡Cuenta creada! Bienvenido a FinanTrack');
      router.replace('/dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al crear la cuenta');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="Nombre"
        type="text"
        placeholder="¿Cómo te llamas?"
        autoComplete="given-name"
        variant="underlined"
        leftIcon={<User size={16} />}
        error={errors.username?.message}
        {...register('username')}
      />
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
        placeholder="Mínimo 6 caracteres"
        autoComplete="new-password"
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
      <Input
        label="Confirmar contraseña"
        type={showConfirm ? 'text' : 'password'}
        placeholder="Repite tu contraseña"
        autoComplete="new-password"
        variant="underlined"
        leftIcon={<Lock size={16} />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            className="text-[#9CA3AF] transition-colors hover:text-[#2563EB]"
            aria-label={showConfirm ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        }
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <Button
        type="submit"
        size="lg"
        fullWidth
        isLoading={isSubmitting}
        rightIcon={<ArrowRight size={18} strokeWidth={2.5} />}
        className="!mt-7 h-12 rounded-[14px] border-0 bg-gradient-to-r from-[#4338CA] via-[#2563EB] to-[#06B6D4] text-[15px] font-semibold tracking-wide text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.6)] transition-all hover:brightness-110 hover:shadow-[0_16px_34px_-8px_rgba(37,99,235,0.7)]"
      >
        Crear cuenta
      </Button>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <AuthProvider>
      <AuthShell
        title="Crea tu cuenta"
        subtitle="Empieza a controlar tus finanzas hoy"
        footer={
          <>
            ¿Ya tienes una cuenta?{' '}
            <Link
              href="/login"
              className="font-semibold text-[#2563EB] transition-colors hover:underline"
            >
              Inicia sesión
            </Link>
          </>
        }
      >
        <RegisterForm />
      </AuthShell>
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}
