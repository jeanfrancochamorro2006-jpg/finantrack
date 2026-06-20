'use client';

import React from 'react';

interface SkeletonProps {
  className?: string;
  lines?: number;
}

export function Skeleton({ className = '', lines = 1 }: SkeletonProps) {
  if (lines > 1) {
    return (
      <div className="flex flex-col gap-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={[
              'animate-pulse bg-[#F3F4F6] rounded-[6px]',
              i === lines - 1 ? 'w-3/4' : 'w-full',
              'h-4',
              className,
            ].join(' ')}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={[
        'animate-pulse bg-[#F3F4F6] rounded-[6px]',
        className,
      ].join(' ')}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-5 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-8 rounded-[8px]" />
      </div>
      <Skeleton className="h-7 w-32" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}
