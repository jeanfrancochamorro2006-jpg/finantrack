'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
  Wallet,
  LogOut,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { href: '/dashboard',     label: 'Dashboard',      icon: <LayoutDashboard size={18} /> },
  { href: '/ingresos',      label: 'Ingresos',        icon: <TrendingUp size={18} /> },
  { href: '/gastos',        label: 'Gastos',          icon: <TrendingDown size={18} /> },
  { href: '/ahorros',       label: 'Ahorros',         icon: <PiggyBank size={18} /> },
  { href: '/metas',         label: 'Metas',           icon: <Target size={18} /> },
  { href: '/proyecciones',  label: 'Proyecciones',    icon: <LineChart size={18} /> },
  { href: '/analitica',     label: 'Analítica',       icon: <BarChart3 size={18} /> },
  { href: '/reportes',      label: 'Reportes',        icon: <FileText size={18} /> },
  { href: '/configuracion', label: 'Configuración',   icon: <Settings size={18} /> },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={[
          'fixed top-0 left-0 h-full z-40 flex flex-col',
          'bg-[#0B1120] border-r border-slate-800 shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          // Mobile: deslizable
          'lg:relative lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          // Desktop: colapsable
          collapsed ? 'w-[72px]' : 'w-[260px]',
        ].join(' ')}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-slate-800/60 flex-shrink-0">
          <div className="w-7 h-7 bg-[#2563EB] rounded-[8px] flex items-center justify-center flex-shrink-0">
            <Wallet size={14} className="text-white" />
          </div>
          {!collapsed && (
            <span className="text-white font-bold text-[15px] tracking-wide">
              FinanTrack
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 custom-scrollbar">
          <ul className="space-y-1.5" role="list">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onMobileClose}
                    title={collapsed ? item.label : undefined}
                    className={[
                      'flex items-center gap-3.5 px-3.5 py-2.5 rounded-[10px] text-[13px] font-medium',
                      'transition-all duration-200 group relative overflow-hidden',
                      active
                        ? 'text-white bg-blue-600/10'
                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200',
                      collapsed ? 'justify-center' : '',
                    ].join(' ')}
                  >
                    {active && (
                      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-blue-500 rounded-r-full" />
                    )}
                    <span className={`flex-shrink-0 transition-colors ${active ? 'text-blue-500' : 'group-hover:text-slate-300'}`}>
                      {item.icon}
                    </span>
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer: usuario + colapsar */}
        <div className="border-t border-slate-800/60 p-3 flex-shrink-0">
          {/* Logout */}
          <button
            onClick={logout}
            title={collapsed ? 'Cerrar sesión' : undefined}
            className={[
              'flex items-center gap-3.5 w-full px-3.5 py-2.5 rounded-[10px] text-[13px] font-medium',
              'text-slate-400 hover:bg-slate-800/50 hover:text-red-400 transition-all duration-200',
              collapsed ? 'justify-center' : '',
            ].join(' ')}
          >
            <LogOut size={18} />
            {!collapsed && <span>Cerrar sesión</span>}
          </button>

          {/* User info */}
          {!collapsed && user && (
            <div className="mt-3 px-3.5 pb-2">
              <p className="text-[13px] font-semibold text-slate-200 truncate">
                {user.username}
              </p>
              <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
            </div>
          )}

          {/* Collapse toggle — desktop only */}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden lg:flex items-center justify-center w-full mt-2 h-9 rounded-[10px] text-slate-500 hover:bg-slate-800 hover:text-white transition-all duration-200"
            aria-label={collapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </aside>
    </>
  );
}
