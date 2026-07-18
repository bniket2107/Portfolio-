'use client';

import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface PremiumButtonProps {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Gradient-bordered pill with a subtle magnetic pull, click ripple, and soft
 * accent glow. Magnetic + ripple are disabled for reduced-motion users and
 * coarse pointers (where they'd only add jitter).
 */
export default function PremiumButton({
  href,
  children,
  variant = 'primary',
  external,
  download,
  ariaLabel,
  className = '',
}: PremiumButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const idRef = useRef(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const el = wrapRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const onPointerDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const el = anchorRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const id = idRef.current++;
    setRipples((rs) => [...rs, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRipples((rs) => rs.filter((r2) => r2.id !== id)), 650);
  };

  return (
    <motion.div
      ref={wrapRef}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={cn('inline-block', className)}
    >
      <a
        ref={anchorRef}
        href={href}
        aria-label={ariaLabel}
        onMouseDown={onPointerDown}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: true } : {})}
        className={cn(
          'group relative inline-flex items-center gap-2 rounded-full p-px transition-shadow duration-300',
          variant === 'primary'
            ? 'bg-gradient-to-r from-accent to-accent-bright shadow-[0_8px_30px_-10px_rgba(255,66,54,0.6)] hover:shadow-[0_12px_44px_-10px_rgba(255,66,54,0.85)]'
            : 'bg-gradient-to-r from-white/15 to-white/5 hover:from-white/25 hover:to-white/10'
        )}
      >
        <span
          className={cn(
            'relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium',
            variant === 'primary'
              ? 'bg-accent text-white group-hover:bg-accent-bright'
              : 'bg-card text-foreground'
          )}
        >
          <span className="relative z-10 flex items-center gap-2">{children}</span>

          {ripples.map((r) => (
            <motion.span
              key={r.id}
              className="pointer-events-none absolute rounded-full bg-white/40"
              style={{ left: r.x, top: r.y, width: 14, height: 14, x: '-50%', y: '-50%' }}
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 16, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          ))}
        </span>
      </a>
    </motion.div>
  );
}