'use client';

import React from 'react';
import Link from 'next/link';
import { useDashboard } from '@/hooks/useDashboard';
import { useAuth } from '@/hooks/useAuth';
import { formatCurrency } from '@/lib/formatters';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { FileText, TrendingUp, TrendingDown, PiggyBank, Wallet, ExternalLink } from 'lucide-react';

export default function ReportesPage() {
  const { user } = useAuth();
  const { totalIncome, totalExpenses, totalSavings, balance } = useDashboard();
  const currency = user?.currency ?? 'USD';

  return (
    <div className="space-y-6 max-w-2xl">
      <Card padding="md">
        <CardHeader>
          <CardTitle>Resumen financiero actual</CardTitle>
          <div className="w-8 h-8 bg-[#EFF6FF] rounded-[8px] flex items-center justify-center">
            <FileText size={16} className="text-[#2563EB]" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#F0FDF4] rounded-[10px] flex items-center justify-center">
                <TrendingUp size={16} className="text-[#22C55E]" />
              </div>
              <div>
                <p className="text-xs text-[#9CA3AF]">Ingresos</p>
                <p className="text-base font-bold text-[#22C55E]">{formatCurrency(totalIncome, currency)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#FEF2F2] rounded-[10px] flex items-center justify-center">
                <TrendingDown size={16} className="text-[#EF4444]" />
              </div>
              <div>
                <p className="text-xs text-[#9CA3AF]">Gastos</p>
                <p className="text-base font-bold text-[#EF4444]">{formatCurrency(totalExpenses, currency)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#EFF6FF] rounded-[10px] flex items-center justify-center">
                <PiggyBank size={16} className="text-[#2563EB]" />
              </div>
              <div>
                <p className="text-xs text-[#9CA3AF]">Ahorros</p>
                <p className="text-base font-bold text-[#2563EB]">{formatCurrency(totalSavings, currency)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${balance >= 0 ? 'bg-[#F0FDF4]' : 'bg-[#FEF2F2]'}`}>
                <Wallet size={16} className={balance >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'} />
              </div>
              <div>
                <p className="text-xs text-[#9CA3AF]">Balance</p>
                <p className={`text-base font-bold ${balance >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>{formatCurrency(balance, currency)}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card padding="md">
        <CardHeader>
          <CardTitle>Generar reportes PDF</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#6B7280] mb-4">
            Para generar reportes en PDF con gráficos y detalles completos, ve a la sección de Configuración.
          </p>
          <Link href="/configuracion">
            <Button variant="primary" size="md" rightIcon={<ExternalLink size={14} />}>
              Ir a Configuración → Reportes
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
