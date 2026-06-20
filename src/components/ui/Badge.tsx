'use client';

import React from 'react';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'secondary';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:   'bg-[#F3F4F6] text-[#374151]',
  primary:   'bg-[#EFF6FF] text-[#2563EB]',
  success:   'bg-[#F0FDF4] text-[#16A34A]',
  warning:   'bg-[#FFFBEB] text-[#D97706]',
  error:     'bg-[#FEF2F2] text-[#DC2626]',
  secondary: 'bg-[#F1F5F9] text-[#475569]',
};

export function Badge({
  children,
  variant = 'default',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center px-2 py-0.5 rounded-[4px] text-xs font-medium',
        variantStyles[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
