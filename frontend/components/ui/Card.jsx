'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function Card({
  children,
  className = '',
  glass = false,
  hoverEffect = true,
  onClick,
  ...props
}) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -3, transition: { duration: 0.2 } } : {}}
      onClick={onClick}
      className={cn(
        'rounded-2xl border border-slate-100 bg-white p-5 shadow-medical-card transition-all duration-200',
        glass && 'glass-card border-white/60',
        onClick && 'cursor-pointer hover:shadow-medical-soft hover:border-sky-200',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
