'use client';

import React from 'react';
import { formatCurrency } from '@/lib/formatters';

interface MonthHeaderProps {
  label: string;
  count: number;
  total: number;
  sign?: '+' | '-' | '';
  /** Clase de color para el monto total, ej: "text-[#22C55E]" */
  totalClassName?: string;
}

/** Cabecera de un grupo mensual: nombre del mes, nº de movimientos y subtotal. */
export function MonthHeader({
  label,
  count,
  total,
  sign = '',
  totalClassName = 'text-[#111827]',
}: MonthHeaderProps) {
  return (
    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#E5E7EB] bg-[#F9FAFB]/95 px-4 py-2.5 backdrop-blur-sm sm:px-5">
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate text-[12px] font-semibold uppercase tracking-wide text-[#374151]">
          {label}
        </span>
        <span className="flex-shrink-0 rounded-full bg-[#E5E7EB] px-1.5 py-0.5 text-[10px] font-medium text-[#6B7280]">
          {count}
        </span>
      </div>
      <div className="flex flex-shrink-0 items-baseline gap-1.5">
        <span className="hidden text-[11px] font-medium text-[#9CA3AF] sm:inline">Total</span>
        <span className={`text-[13px] font-bold ${totalClassName}`}>
          {sign}
          {formatCurrency(total, 'PEN')}
        </span>
      </div>
    </div>
  );
}
