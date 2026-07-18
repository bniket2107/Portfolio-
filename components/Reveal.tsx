'use client';

import { motion, type Variants } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'section' | 'li' | 'span' | 'p';
  once?: boolean;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

/**
 * Reveals children on scroll-in. Honors prefers-reduced-motion via the
 * global CSS rule that collapses transition durations to ~0.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  as = 'div',
  once = true,
}: RevealProps) {
  const [ref, isIntersecting] = useIntersectionObserver<HTMLElement>({
    threshold: 0.15,
    rootMargin: '0px 0px -10% 0px',
    triggerOnce: once,
  });

  const MotionTag = (motion as unknown as Record<string, typeof motion.div>)[as];

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isIntersecting ? 'visible' : 'hidden'}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
        y: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{ '--reveal-y': `${y}px` } as React.CSSProperties}
    >
      {children}
    </MotionTag>
  );
}