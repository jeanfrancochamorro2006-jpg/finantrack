'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Wallet, Mail, Lock, User } from 'lucide-react';
import { toast } from 'sonner';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { registerSchema, type RegisterSchema } from '@/utils/validationSchemas';
import { Toaster } from 'sonner';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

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
      toast.error(
        error instanceof Error ? error.message : 'Error al crear la cuenta'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="flex gap-4">
        <Input
          label="Nombre"
          type="text"
          autoComplete="given-name"
          variant="underlined"
          leftIcon={<User size={16} />}
          error={errors.username?.message}
          {...register('username')}
        />
      </div>
      <Input
        label="Email"
        type="email"
        autoComplete="email"
        variant="underlined"
        leftIcon={<Mail size={16} />}
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Contraseña"
        type={showPassword ? 'text' : 'password'}
        autoComplete="new-password"
        variant="underlined"
        leftIcon={<Lock size={16} />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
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
        autoComplete="new-password"
        variant="underlined"
        leftIcon={<Lock size={16} />}
        rightElement={
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            className="text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
          >
            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        }
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      
      <div className="pt-4 flex justify-center">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          className="rounded-full w-full max-w-[200px] h-[48px] shadow-lg shadow-blue-500/30 font-semibold"
          leftIcon={
            <div className="w-6 h-6 rounded-full bg-[#10b981] flex items-center justify-center text-white mr-1 shadow-sm">
              <ArrowRight size={14} strokeWidth={3} />
            </div>
          }
        >
          CREAR CUENTA
        </Button>
      </div>
      
      <div className="text-center pt-2">
        <Link href="/login" className="text-[13px] text-gray-500 hover:text-[#2563EB] transition-colors hover:underline">
          Ya tengo una cuenta
        </Link>
      </div>
    </form>
  );
}

export default function RegisterPage() {
  return (
    <AuthProvider>
      {/* Dark background with starry effect */}
      <div className="min-h-screen bg-[#050B14] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
        
        {/* Stars overlay */}
        <div className="absolute inset-0 z-0 opacity-50" style={{ backgroundImage: 'radial-gradient(1px 1px at 20px 30px, white, rgba(0,0,0,0)), radial-gradient(1px 1px at 40px 70px, white, rgba(0,0,0,0)), radial-gradient(1px 1px at 50px 160px, white, rgba(0,0,0,0)), radial-gradient(1px 1px at 90px 40px, white, rgba(0,0,0,0)), radial-gradient(1px 1px at 130px 80px, white, rgba(0,0,0,0)), radial-gradient(1px 1px at 160px 120px, white, rgba(0,0,0,0))', backgroundRepeat: 'repeat', backgroundSize: '200px 200px' }} />
        <div className="absolute inset-0 z-0 opacity-30" style={{ backgroundImage: 'radial-gradient(1.5px 1.5px at 10px 10px, white, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 150px 150px, white, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 80px 120px, white, rgba(0,0,0,0))', backgroundRepeat: 'repeat', backgroundSize: '300px 300px' }} />

        {/* Main Card */}
        <div className="w-full max-w-[1000px] h-[850px] md:h-[650px] bg-white rounded-[32px] md:rounded-[40px] shadow-[0_0_60px_rgba(37,99,235,0.15)] relative flex flex-col md:flex-row overflow-hidden z-10">
          
          {/* Blue Graphic Area */}
          <div className="w-full h-[30%] md:h-full md:w-[45%] relative z-10 flex-shrink-0">
            {/* Background shape */}
            <div className="absolute inset-0 bg-[#2563EB] rounded-br-[120px] md:rounded-br-[0px] md:rounded-r-[150px] overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay pointer-events-none" />
              {/* Decorative circles */}
              <div className="absolute -top-20 -left-20 w-64 h-64 border-[30px] border-white/10 rounded-full" />
              <div className="absolute -bottom-32 -right-10 w-80 h-80 border-[40px] border-white/10 rounded-full" />
            </div>
            {/* Content inside blue area */}
            <div className="relative h-full flex flex-col items-center justify-center p-8 text-white">
              <div className="w-32 h-32 md:w-40 md:h-40 relative mb-4 opacity-90 drop-shadow-2xl flex items-center justify-center bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20">
                 <Wallet size={80} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Form Area */}
          <div className="flex-1 w-full bg-white relative z-0 flex flex-col justify-center items-center px-6 py-8 overflow-y-auto custom-scrollbar">
            <div className="w-full max-w-[320px] md:max-w-[400px] py-6">
              {/* Logo and title */}
              <div className="flex flex-col items-center md:items-start mb-8 w-full">
                <div className="h-12 w-56 md:w-48 relative mb-2">
                  <Image src="/logo.png" alt="FinanTrack Logo" fill className="object-contain object-center md:object-left" />
                </div>
                <p className="text-[15px] text-gray-500 md:ml-2 text-center md:text-left">Crea tu cuenta ahora</p>
              </div>
              
              <RegisterForm />
            </div>
          </div>

        </div>

      </div>
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}
