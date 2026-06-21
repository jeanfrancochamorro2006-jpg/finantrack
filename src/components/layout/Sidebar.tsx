'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Target,
  BarChart3,
  LineChart,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { href: '/dashboard',     label: 'Dashboard',    icon: <LayoutDashboard size={18} /> },
  { href: '/ingresos',      label: 'Ingresos',     icon: <TrendingUp size={18} /> },
  { href: '/gastos',        label: 'Gastos',       icon: <TrendingDown size={18} /> },
  { href: '/ahorros',       label: 'Ahorros',      icon: <PiggyBank size={18} /> },
  { href: '/metas',         label: 'Metas',        icon: <Target size={18} /> },
  { href: '/proyecciones',  label: 'Proyecciones', icon: <LineChart size={18} /> },
  { href: '/analitica',     label: 'Analítica',    icon: <BarChart3 size={18} /> },
  { href: '/reportes',      label: 'Reportes',     icon: <FileText size={18} /> },
  { href: '/configuracion', label: 'Configuración', icon: <Settings size={18} /> },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

/** Marca compacta (icono) para el estado colapsado. */
function BrandMark() {
  return (
    <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.6)]">
      <TrendingUp size={18} strokeWidth={2.6} className="text-white" />
    </div>
  );
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  const initials = user?.username ? user.username.slice(0, 2).toUpperCase() : 'FT';

  return (
    <>
      {/* Overlay móvil */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Panel */}
      <aside
        className={[
          'fixed left-0 top-0 z-40 flex h-full flex-col bg-white',
          'border-r border-slate-200 transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          'shadow-2xl lg:relative lg:translate-x-0 lg:shadow-none',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          collapsed ? 'w-[76px]' : 'w-[260px]',
        ].join(' ')}
      >
        {/* Logo */}
        <div
          className={[
            'flex h-16 flex-shrink-0 items-center border-b border-slate-100',
            collapsed ? 'justify-center px-0' : 'px-5',
          ].join(' ')}
        >
          {collapsed ? (
            <BrandMark />
          ) : (
            <Link href="/dashboard" onClick={onMobileClose} className="flex items-center">
              <Image
                src="/logo.png"
                alt="FinanTrack"
                width={150}
                height={34}
                priority
                className="h-[30px] w-auto object-contain"
              />
            </Link>
          )}
        </div>

        {/* Nav */}
        <nav className="custom-scrollbar flex-1 overflow-y-auto px-3 py-5">
          {!collapsed && (
            <p className="mb-2 px-3.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Menú
            </p>
          )}
          <ul className="space-y-1" role="list">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onMobileClose}
                    title={collapsed ? item.label : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={[
                      'group relative flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-[13px] font-medium',
                      'transition-all duration-200',
                      active
                        ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                      collapsed ? 'justify-center' : '',
                    ].join(' ')}
                  >
                    {active && (
                      <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#2563EB]" />
                    )}
                    <span
                      className={[
                        'flex-shrink-0 transition-colors',
                        active ? 'text-[#2563EB]' : 'text-slate-400 group-hover:text-slate-600',
                      ].join(' ')}
                    >
                      {item.icon}
                    </span>
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-slate-100 p-3">
          {/* Usuario */}
          {user && (
            <div
              className={[
                'mb-2 flex items-center gap-3 rounded-[10px] px-2 py-2',
                collapsed ? 'justify-center' : '',
              ].join(' ')}
            >
              <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-[12px] font-semibold text-white">
                {initials}
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-slate-800">
                    {user.username}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">{user.email}</p>
                </div>
              )}
            </div>
          )}

          {/* Cerrar sesión */}
          <button
            onClick={logout}
            title={collapsed ? 'Cerrar sesión' : undefined}
            className={[
              'flex w-full items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-[13px] font-medium',
              'text-slate-600 transition-all duration-200 hover:bg-red-50 hover:text-red-600',
              collapsed ? 'justify-center' : '',
            ].join(' ')}
          >
            <LogOut size={18} className="flex-shrink-0" />
            {!collapsed && <span>Cerrar sesión</span>}
          </button>

          {/* Colapsar — solo desktop */}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="mt-1 hidden h-9 w-full items-center justify-center rounded-[10px] text-slate-400 transition-all duration-200 hover:bg-slate-100 hover:text-slate-700 lg:flex"
            aria-label={collapsed ? 'Expandir menú' : 'Colapsar menú'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </aside>
    </>
  );
}
