import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function FadeUp({ children, delay = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const CARD_BASE_CLASSES =
  'rounded-2xl border border-[#E6DCCF] bg-[#FAF6F0] shadow-[0_4px_20px_-4px_rgba(46,38,32,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_-6px_rgba(46,38,32,0.1)]';
