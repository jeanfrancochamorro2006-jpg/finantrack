'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Target,
  BarChart3,
} from 'lucide-react';

const mobileNav = [
  { href: '/dashboard',  label: 'Inicio',    icon: <LayoutDashboard size={20} /> },
  { href: '/ingresos',   label: 'Ingresos',  icon: <TrendingUp size={20} /> },
  { href: '/gastos',     label: 'Gastos',    icon: <TrendingDown size={20} /> },
  { href: '/ahorros',    label: 'Ahorros',   icon: <PiggyBank size={20} /> },
  { href: '/metas',      label: 'Metas',     icon: <Target size={20} /> },
  { href: '/analitica',  label: 'Analítica', icon: <BarChart3 size={20} /> },
];

export function MobileNav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-[#E5E7EB] safe-area-pb"
      aria-label="Navegación principal móvil"
    >
      <ul className="flex items-center justify-around h-16 px-1">
        {mobileNav.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={[
                  'flex flex-col items-center justify-center gap-0.5 h-full rounded-[8px]',
                  'text-[10px] font-medium transition-colors duration-150',
                  active
                    ? 'text-[#2563EB]'
                    : 'text-[#9CA3AF] hover:text-[#6B7280]',
                ].join(' ')}
              >
                <span
                  className={
                    active
                      ? 'text-[#2563EB]'
                      : 'text-[#9CA3AF]'
                  }
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
