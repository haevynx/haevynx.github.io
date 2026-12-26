import React from 'react';
import { motion } from 'framer-motion';

export const EASE_STUDIO = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE = {
  type: 'spring',
  stiffness: 380,
  damping: 34,
  mass: 0.85,
} as const;

/**
 * Masked Line Reveal — calm, confident editorial entrance (no jittery per-word bounce)
 */
export const MaskedLine: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <span className={`block overflow-hidden pb-[0.06em] -mb-[0.06em] ${className}`}>
    <motion.span
      className="block"
      initial={{ y: '108%' }}
      animate={{ y: '0%' }}
      transition={{ duration: 0.72, delay, ease: EASE_STUDIO }}
    >
      {children}
    </motion.span>
  </span>
);

/**
 * Natural Scroll Reveal — restrained upward glide on viewport entry
 */
export const EditorialReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.65, delay, ease: EASE_STUDIO }}
    className={className}
  >
    {children}
  </motion.div>
);
