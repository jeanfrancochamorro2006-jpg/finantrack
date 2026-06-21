'use client';

import React from 'react';
import { TrendingUp, ArrowUpRight, ShieldCheck, WifiOff, Sparkles } from 'lucide-react';

interface AuthShellProps {
  /** Título principal del formulario, ej: "Bienvenido de nuevo" */
  title: string;
  /** Subtítulo bajo el título */
  subtitle: string;
  /** Formulario (campos + botón) */
  children: React.ReactNode;
  /** Enlace inferior, ej: "Crear una cuenta" */
  footer: React.ReactNode;
}

/** Pequeña tarjeta de marca con icono + nombre del producto. */
function Wordmark() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-10 w-10 place-items-center rounded-[12px] bg-gradient-to-br from-[#34D399] to-[#06B6D4] shadow-[0_8px_24px_-6px_rgba(6,182,212,0.6)]">
        <TrendingUp size={20} strokeWidth={2.6} className="text-[#06283D]" />
      </div>
      <span className="text-[19px] font-bold tracking-tight text-white">
        Finan<span className="text-[#5EEAD4]">Track</span>
      </span>
    </div>
  );
}

/** Panel de marca: aurora animada + tarjeta financiera de cristal flotante. */
function BrandPanel() {
  const features = [
    { icon: ShieldCheck, label: 'Cifrado local' },
    { icon: WifiOff, label: 'Funciona offline' },
    { icon: Sparkles, label: 'Insights con IA' },
  ];

  return (
    <aside className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#070B1A] px-8 py-9 lg:min-h-screen lg:px-12 lg:py-12">
      {/* Aurora blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="animate-aurora absolute -left-24 -top-28 h-[26rem] w-[26rem] rounded-full bg-[#4338CA] opacity-50 blur-[90px]" />
        <div className="animate-aurora absolute -right-20 top-1/3 h-[24rem] w-[24rem] rounded-full bg-[#06B6D4] opacity-40 blur-[100px] [animation-delay:-4s]" />
        <div className="animate-aurora absolute -bottom-28 left-1/4 h-[22rem] w-[22rem] rounded-full bg-[#10B981] opacity-40 blur-[100px] [animation-delay:-8s]" />
      </div>
      {/* Rejilla sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse at 30% 20%, black, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 30% 20%, black, transparent 75%)',
        }}
      />

      {/* Top: marca */}
      <div className="relative z-10">
        <Wordmark />
      </div>

      {/* Centro: titular + tarjeta flotante */}
      <div className="relative z-10 my-8 lg:my-0">
        <h1 className="max-w-md text-[26px] font-bold leading-tight tracking-tight text-white sm:text-[32px] lg:text-[38px]">
          Toma el control de{' '}
          <span className="bg-gradient-to-r from-[#5EEAD4] to-[#818CF8] bg-clip-text text-transparent">
            tu dinero
          </span>
        </h1>
        <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-slate-300/90">
          Registra ingresos, gastos y metas. Visualiza tu progreso y proyecta tu
          futuro financiero en un solo lugar.
        </p>

        {/* Tarjeta de cristal */}
        <div className="animate-float-slow mt-8 hidden max-w-[300px] rounded-[20px] border border-white/15 bg-white/[0.07] p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:block">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-300/80">
              Balance total
            </span>
            <span className="flex items-center gap-1 rounded-full bg-[#10B981]/20 px-2 py-0.5 text-[11px] font-semibold text-[#5EEAD4]">
              <ArrowUpRight size={12} strokeWidth={3} />
              12.5%
            </span>
          </div>
          <p className="mt-1.5 text-[28px] font-bold tracking-tight text-white">
            $12,480<span className="text-slate-400">.50</span>
          </p>

          {/* Mini sparkline */}
          <svg viewBox="0 0 260 64" className="mt-3 h-16 w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="authSpark" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <linearGradient id="authSparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,48 L40,40 L80,44 L120,26 L160,30 L200,14 L260,8 L260,64 L0,64 Z"
              fill="url(#authSparkFill)"
            />
            <path
              d="M0,48 L40,40 L80,44 L120,26 L160,30 L200,14 L260,8"
              fill="none"
              stroke="url(#authSpark)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-draw-line"
            />
          </svg>

          {/* Chips */}
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-[12px] bg-white/[0.06] px-3 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                Ingresos
              </p>
              <p className="text-[14px] font-semibold text-[#5EEAD4]">+$8,200</p>
            </div>
            <div className="rounded-[12px] bg-white/[0.06] px-3 py-2">
              <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                Gastos
              </p>
              <p className="text-[14px] font-semibold text-[#FCA5A5]">-$3,140</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: features */}
      <div className="relative z-10 flex flex-wrap gap-x-5 gap-y-2">
        {features.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-1.5 text-[12px] text-slate-300/80">
            <Icon size={14} className="text-[#5EEAD4]" />
            {label}
          </div>
        ))}
      </div>
    </aside>
  );
}

export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="min-h-screen w-full bg-white lg:grid lg:grid-cols-[1.05fr_1fr]">
      <BrandPanel />

      {/* Panel del formulario */}
      <main className="flex min-h-screen items-center justify-center bg-white px-6 py-10 sm:px-10 lg:min-h-screen">
        <div className="animate-rise w-full max-w-[400px]">
          <div className="mb-8">
            <h2 className="text-[24px] font-bold tracking-tight text-[#0F172A] sm:text-[28px]">
              {title}
            </h2>
            <p className="mt-1.5 text-[14px] text-[#6B7280]">{subtitle}</p>
          </div>

          {children}

          <div className="mt-7 text-center text-[13px] text-[#6B7280]">{footer}</div>
        </div>
      </main>
    </div>
  );
}
