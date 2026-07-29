'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-primary-600 hover:bg-primary-700 text-white shadow-medical-soft shadow-primary-500/20',
  secondary: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-medical-soft shadow-emerald-500/20',
  outline: 'border border-slate-200 hover:border-primary-500 bg-white hover:bg-sky-50/50 text-slate-700 hover:text-primary-700',
  ghost: 'bg-transparent hover:bg-slate-100 text-slate-700 hover:text-slate-900',
  danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs font-semibold rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm font-semibold rounded-xl gap-2',
  lg: 'px-6 py-3 text-base font-semibold rounded-2xl gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  className = '',
  leftIcon = null,
  rightIcon = null,
  onClick,
  type = 'button',
  as = 'button',
  ...props
}) {
  const Component = as === 'span' ? motion.span : as === 'div' ? motion.div : motion.button;

  const extraProps = {};
  if (as === 'button') {
    extraProps.type = type;
    extraProps.disabled = isDisabled || isLoading;
  }

  return (
    <Component
      whileTap={{ scale: isDisabled || isLoading ? 1 : 0.98 }}
      whileHover={{ scale: isDisabled || isLoading ? 1 : 1.01 }}
      onClick={onClick}
      suppressHydrationWarning
      className={cn(
        'inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/40 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer select-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...extraProps}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          {leftIcon && <span className="shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="shrink-0">{rightIcon}</span>}
        </>
      )}
    </Component>
  );
}
