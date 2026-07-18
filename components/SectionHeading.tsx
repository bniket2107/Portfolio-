'use client';

import { cn } from '@/lib/utils';
import Reveal from '@/components/Reveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  className = '',
  align = 'left',
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className
      )}
    >
      <div className="flex items-center gap-3 font-mono-label text-muted-foreground">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-border" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="h2 max-w-3xl text-balance text-foreground">{title}</h2>
      {intro && (
        <p
          className={cn(
            'lead max-w-2xl text-pretty text-muted-foreground',
            align === 'center' && 'mx-auto'
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}