'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  variant?: 'default' | 'underlined';
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, variant = 'default', leftIcon, rightElement, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-medium text-[#374151]">
            {label}
            {props.required && <span className="text-[#EF4444] ml-0.5">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={[
              'w-full text-sm text-[#111827] transition-colors duration-150',
              'placeholder:text-[#9CA3AF] focus:outline-none',
              'autofill:shadow-[inset_0_0_0px_1000px_white] autofill:text-[#111827]',
              'disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF] disabled:cursor-not-allowed',
              variant === 'underlined'
                ? [
                    'h-10 bg-transparent border-0 border-b',
                    error
                      ? 'border-[#EF4444] focus:border-[#EF4444]'
                      : 'border-gray-300 focus:border-[#2563EB]',
                    leftIcon ? 'pl-8' : 'pl-0',
                    rightElement ? 'pr-8' : 'pr-0',
                  ].join(' ')
                : [
                    'h-9 rounded-[8px] border bg-white px-3',
                    'focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]',
                    error
                      ? 'border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]'
                      : 'border-[#E5E7EB]',
                    leftIcon ? 'pl-9' : '',
                    rightElement ? 'pr-9' : '',
                  ].join(' '),
              className,
            ]
              .filter(Boolean)
              .join(' ')}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
              {rightElement}
            </div>
          )}
        </div>
        {error && (
          <p className="flex items-center gap-1 text-xs text-[#EF4444]">
            <AlertCircle size={12} />
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs text-[#9CA3AF]">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, placeholder, className = '', children, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-medium text-[#374151]">
            {label}
            {props.required && <span className="text-[#EF4444] ml-0.5">*</span>}
          </label>
        )}
        <select
          ref={ref}
          className={[
            'w-full h-9 rounded-[8px] border bg-white px-3 text-sm text-[#111827]',
            'transition-colors duration-150 cursor-pointer appearance-none',
            'focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]',
            'disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF] disabled:cursor-not-allowed',
            error
              ? 'border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]'
              : 'border-[#E5E7EB]',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {children}
        </select>
        {error && (
          <p className="flex items-center gap-1 text-xs text-[#EF4444]">
            <AlertCircle size={12} />
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs text-[#9CA3AF]">{hint}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-xs font-medium text-[#374151]">
            {label}
            {props.required && <span className="text-[#EF4444] ml-0.5">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={[
            'w-full rounded-[8px] border bg-white px-3 py-2 text-sm text-[#111827]',
            'placeholder:text-[#9CA3AF] resize-none',
            'transition-colors duration-150',
            'focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]',
            'disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF] disabled:cursor-not-allowed',
            error
              ? 'border-[#EF4444] focus:ring-[#EF4444]/20 focus:border-[#EF4444]'
              : 'border-[#E5E7EB]',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
        {error && (
          <p className="flex items-center gap-1 text-xs text-[#EF4444]">
            <AlertCircle size={12} />
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs text-[#9CA3AF]">{hint}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
