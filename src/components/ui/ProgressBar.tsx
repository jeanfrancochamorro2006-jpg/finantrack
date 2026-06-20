'use client';

import React from 'react';

interface ProgressBarProps {
  value: number;        // 0–100
  size?: 'sm' | 'md';
  color?: 'primary' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
  label?: string;
  animated?: boolean;
}

const colorStyles = {
  primary: 'bg-[#2563EB]',
  success: 'bg-[#22C55E]',
  warning: 'bg-[#F59E0B]',
  error:   'bg-[#EF4444]',
};

const sizeStyles = {
  sm: 'h-1.5',
  md: 'h-2.5',
};

export function ProgressBar({
  value,
  size = 'md',
  color = 'primary',
  showLabel = false,
  label,
  animated = false,
}: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), 100);

  return (
    <div className="w-full">
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className="text-xs text-[#6B7280]">{label}</span>
          )}
          {showLabel && (
            <span className="text-xs font-medium text-[#374151]">
              {clamped.toFixed(0)}%
            </span>
          )}
        </div>
      )}
      <div
        className={[
          'w-full bg-[#F3F4F6] rounded-full overflow-hidden',
          sizeStyles[size],
        ].join(' ')}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={[
            'h-full rounded-full transition-[width] duration-500 ease-out',
            colorStyles[color],
            animated && clamped < 100 ? 'animate-pulse-soft' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
