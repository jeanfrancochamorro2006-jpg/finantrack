'use client';

import React, { useRef } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { useDashboard } from '@/hooks/useDashboard';
import { useIncome } from '@/hooks/useIncome';
import { useExpenses } from '@/hooks/useExpenses';
import { useSavings } from '@/hooks/useSavings';
import { useGoals } from '@/hooks/useGoals';
import { exportBackup, importBackup } from '@/services/backupService';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { formatCurrency, formatDate } from '@/lib/formatters';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { calculateGoalProgress } from '@/utils/financialUtils';
import {
  Download,
  Upload,
  FileDown,
  Shield,
  User,
  Database,
} from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function ConfiguracionPage() {
  const { user } = useAuth();
  const { totalIncome, totalExpenses, totalSavings, balance } = useDashboard();
  const { incomes } = useIncome();
  const { expenses } = useExpenses();
  const { savings } = useSavings();
  const { goals } = useGoals();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currency = user?.currency ?? 'USD';

  // ─── Backup ──────────────────────────────────────────────────────────────

  const handleExport = async () => {
    if (!user?.id) return;
    try {
      await exportBackup(user.id);
      toast.success('Respaldo exportado correctamente');
    } catch {
      toast.error('Error al exportar el respaldo');
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.id) return;
    try {
      const { imported } = await importBackup(file, user.id);
      toast.success(`${imported} registros importados correctamente`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Error al importar el respaldo');
    }
    e.target.value = '';
  };

  // ─── PDF Reporte Mensual ─────────────────────────────────────────────────

  const generateMonthlyPDF = async () => {
    try {
      const doc = new jsPDF();
      const pageW = doc.internal.pageSize.getWidth();

      // Header
      doc.setFillColor(37, 99, 235);
      doc.rect(0, 0, pageW, 35, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text('FinanTrack', 14, 18);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('Reporte Mensual', 14, 27);
      doc.text(new Date().toLocaleDateString('es-PE', { month: 'long', year: 'numeric' }), pageW - 14, 27, { align: 'right' });

      // Usuario
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(`Usuario: ${user?.username}`, 14, 50);

      // KPIs
      let y = 65;
      doc.setFontSize(13);
      doc.text('Resumen del mes', 14, y);
      y += 8;

      doc.setFillColor(249, 250, 251);
      doc.rect(14, y, pageW - 28, 40, 'F');
      doc.setDrawColor(229, 231, 235);
      doc.rect(14, y, pageW - 28, 40, 'S');

      const kpis = [
        ['Ingresos totales', formatCurrency(totalIncome, currency)],
        ['Gastos totales', formatCurrency(totalExpenses, currency)],
        ['Ahorros', formatCurrency(totalSavings, currency)],
        ['Balance', formatCurrency(balance, currency)],
      ];

      doc.setFontSize(10);
      kpis.forEach(([label, value], i) => {
        const col = i < 2 ? 14 : pageW / 2;
        const row = i % 2 === 0 ? y + 10 : y + 26;
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(107, 114, 128);
        doc.text(label, col + 5, row);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(17, 24, 39);
        doc.text(value, col + 5, row + 7);
      });
      y += 52;

      // Ingresos recientes
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text('Ingresos recientes', 14, y);
      y += 7;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      incomes.slice(0, 8).forEach((item) => {
        doc.setTextColor(55, 65, 81);
        doc.text(`${formatDate(item.date)} — ${item.description} (${item.category})`, 14, y);
        doc.setTextColor(34, 197, 94);
        doc.text(`+${formatCurrency(item.amount, currency)}`, pageW - 14, y, { align: 'right' });
        y += 6;
      });
      y += 5;

      // Gastos recientes
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text('Gastos recientes', 14, y);
      y += 7;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      expenses.slice(0, 8).forEach((item) => {
        doc.setTextColor(55, 65, 81);
        doc.text(`${formatDate(item.date)} — ${item.description} (${item.category})`, 14, y);
        doc.setTextColor(239, 68, 68);
        doc.text(`-${formatCurrency(item.amount, currency)}`, pageW - 14, y, { align: 'right' });
        y += 6;
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      });

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(156, 163, 175);
      doc.text('Generado por FinanTrack — finantrack.app', pageW / 2, 285, { align: 'center' });

      doc.save(`finantrack-reporte-mensual-${new Date().toISOString().split('T')[0]}.pdf`);
      toast.success('Reporte PDF generado correctamente');
    } catch {
      toast.error('Error al generar el PDF');
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Perfil */}
      <Card padding="md">
        <CardHeader>
          <CardTitle>Perfil de usuario</CardTitle>
          <div className="w-8 h-8 bg-[#EFF6FF] rounded-[8px] flex items-center justify-center">
            <User size={16} className="text-[#2563EB]" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-lg font-bold flex-shrink-0">
              {user?.username?.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111827]">{user?.username}</p>
              <p className="text-sm text-[#6B7280]">{user?.email}</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                Cuenta creada el {user?.createdAt ? formatDate(user.createdAt) : '—'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reportes PDF */}
      <Card padding="md">
        <CardHeader>
          <CardTitle>Reportes PDF</CardTitle>
          <div className="w-8 h-8 bg-[#FFFBEB] rounded-[8px] flex items-center justify-center">
            <FileDown size={16} className="text-[#F59E0B]" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#6B7280] mb-4">
            Genera reportes en formato PDF con el resumen de tus finanzas.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Download size={15} />}
              onClick={generateMonthlyPDF}
            >
              Reporte mensual
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Respaldos */}
      <Card padding="md">
        <CardHeader>
          <CardTitle>Respaldo de datos</CardTitle>
          <div className="w-8 h-8 bg-[#F0FDF4] rounded-[8px] flex items-center justify-center">
            <Database size={16} className="text-[#22C55E]" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[#6B7280] mb-4">
            Exporta todos tus datos financieros en formato JSON para migrar entre dispositivos o hacer un respaldo.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Button
              variant="success"
              size="md"
              leftIcon={<Download size={15} />}
              onClick={handleExport}
            >
              Exportar respaldo
            </Button>
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Upload size={15} />}
              onClick={() => fileInputRef.current?.click()}
            >
              Importar respaldo
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleImport}
            />
          </div>
          <div className="mt-4 p-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-[8px]">
            <p className="text-xs text-[#92400E]">
              ⚠️ Al importar un respaldo, se agregarán los datos al usuario actual. Los datos existentes no se eliminarán.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Stats del usuario */}
      <Card padding="md">
        <CardHeader>
          <CardTitle>Estadísticas de tu cuenta</CardTitle>
          <div className="w-8 h-8 bg-[#EFF6FF] rounded-[8px] flex items-center justify-center">
            <Shield size={16} className="text-[#2563EB]" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Ingresos registrados', value: incomes.length },
              { label: 'Gastos registrados', value: expenses.length },
              { label: 'Ahorros registrados', value: savings.length },
              { label: 'Metas creadas', value: goals.length },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#F9FAFB] rounded-[8px] p-3">
                <p className="text-xs text-[#9CA3AF]">{stat.label}</p>
                <p className="text-xl font-bold text-[#111827] mt-0.5">{stat.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
