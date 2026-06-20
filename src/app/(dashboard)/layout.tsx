'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { MobileNav } from '@/components/layout/MobileNav';
import { AuthProvider } from '@/hooks/useAuth';
import { AuthGuard } from '@/features/auth/AuthGuard';
import { Toaster } from 'sonner';

function DashboardContent({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Contenido principal */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar onMenuClick={() => setMobileOpen(true)} />

        <main
          className="flex-1 overflow-y-auto pb-20 lg:pb-0 scroll-smooth"
          id="main-content"
        >
          <div className="p-6 md:p-8 lg:p-10 max-w-[1400px] mx-auto animate-fadeIn">
            {children}
          </div>
        </main>
      </div>

      {/* Navegación móvil inferior */}
      <MobileNav />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <AuthGuard>
        <DashboardContent>{children}</DashboardContent>
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: { fontFamily: 'Poppins, sans-serif', fontSize: '13px' },
          }}
        />
      </AuthGuard>
    </AuthProvider>
  );
}
