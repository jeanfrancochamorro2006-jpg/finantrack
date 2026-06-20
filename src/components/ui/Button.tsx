'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'dark';
type Size = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:bg-[#1E40AF] border border-[#2563EB] hover:border-[#1D4ED8] shadow-[0_4px_14px_0_rgb(37_99_235/0.25)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)]',
  secondary:
    'bg-white text-[#111827] hover:bg-[#F9FAFB] active:bg-[#F3F4F6] border border-[#E5E7EB]',
  ghost:
    'bg-transparent text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] border border-transparent',
  danger:
    'bg-[#EF4444] text-white hover:bg-[#DC2626] active:bg-[#B91C1C] border border-[#EF4444]',
  success:
    'bg-[#22C55E] text-white hover:bg-[#16A34A] active:bg-[#15803D] border border-[#22C55E]',
  dark:
    'bg-[#1A1A1A] text-white hover:bg-black active:bg-black border border-[#1A1A1A]',
};

const sizeStyles: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-[6px]',
  md: 'h-9 px-4 text-sm gap-2 rounded-[8px]',
  lg: 'h-11 px-5 text-sm gap-2 rounded-[8px]',
  xl: 'h-[52px] px-6 text-[15px] gap-2 rounded-[16px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={[
        'inline-flex items-center justify-center font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'select-none cursor-pointer',
        variantStyles[variant],
        sizeStyles[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {isLoading ? (
        <Loader2 size={14} className="animate-spin" />
      ) : leftIcon ? (
        leftIcon
      ) : null}
      {children}
      {!isLoading && rightIcon}
    </button>
  );
}
