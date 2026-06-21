'use client';

import React from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Bell } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

interface TopBarProps {
  onMenuClick: () => void;
}

const PAGE_TITLES: Record<string, string> = {
  '/dashboard':     'Dashboard',
  '/ingresos':      'Ingresos',
  '/gastos':        'Gastos',
  '/ahorros':       'Ahorros',
  '/metas':         'Metas Financieras',
  '/proyecciones':  'Proyecciones',
  '/analitica':     'Analítica',
  '/reportes':      'Reportes',
  '/configuracion': 'Configuración',
};

export function TopBar({ onMenuClick }: TopBarProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  const title = PAGE_TITLES[pathname] ?? 'FinanTrack';
  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : 'FT';

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-100 shadow-sm flex-shrink-0">
      {/* Left: menu burger (mobile) + logo (mobile) / título (desktop) */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="!p-2 !h-auto lg:hidden"
          onClick={onMenuClick}
          aria-label="Abrir menú"
        >
          <Menu size={18} />
        </Button>
        {/* Logo en móvil (el sidebar está oculto) */}
        <Image
          src="/logo.png"
          alt="FinanTrack"
          width={130}
          height={28}
          priority
          className="h-[26px] w-auto object-contain lg:hidden"
        />
        {/* Título contextual en desktop */}
        <h1 className="hidden text-sm font-semibold text-[#111827] lg:block">{title}</h1>
      </div>

      {/* Right: notificación + avatar */}
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="!p-2 !h-auto relative"
          aria-label="Notificaciones"
        >
          <Bell size={16} />
        </Button>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
          aria-label={`Usuario: ${user?.username}`}
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
