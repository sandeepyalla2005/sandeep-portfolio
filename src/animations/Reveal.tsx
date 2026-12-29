import React from 'react';
import { motion } from 'framer-motion';

export function RevealBlock({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionTag({
  index,
  label,
  accent = 'electric',
}: {
  index: string;
  label: string;
  accent?: 'electric' | 'lavender';
}) {
  return (
    <div className="mb-4 inline-flex items-center gap-2.5">
      <span
        className={`inline-flex h-5 items-center rounded-full px-2 font-mono text-[10px] font-semibold tracking-[0.12em] ${
          accent === 'lavender'
            ? 'bg-lavender-50 text-lavender-600 ring-1 ring-lavender-200'
            : 'bg-electric-50 text-electric-600 ring-1 ring-electric-200'
        }`}
      >
        {index}
      </span>
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-500">
        {label}
      </span>
    </div>
  );
}
