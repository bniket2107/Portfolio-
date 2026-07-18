'use client';

import { motion } from 'framer-motion';
import type { Experience } from '@/types';

export default function Timeline({ items }: { items: Experience[] }) {
  return (
    <div className="relative">
      {/* Spine */}
      <div
        className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-border via-border to-transparent sm:left-[11px]"
        aria-hidden="true"
      />

      <ol className="space-y-10 sm:space-y-12">
        {items.map((exp, i) => (
          <motion.li
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative pl-8 sm:pl-12"
          >
            {/* Node */}
            <span
              className={`absolute left-0 top-1.5 flex size-4 items-center justify-center sm:size-6 ${
                exp.current ? '' : ''
              }`}
              aria-hidden="true"
            >
              <span
                className={
                  exp.current
                    ? 'size-3 rounded-full bg-accent ring-4 ring-accent/15 sm:size-4'
                    : 'size-2.5 rounded-full bg-border sm:size-3.5'
                }
              />
            </span>

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono-label text-muted-foreground">{exp.period}</span>
                {exp.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono-label text-[0.6rem] text-accent">
                    <span className="size-1.5 rounded-full bg-accent" />
                    Current
                  </span>
                )}
                {exp.location && (
                  <span className="font-mono-label text-[0.6rem] text-muted-foreground-dim">
                    {exp.location}
                  </span>
                )}
              </div>

              <h3 className="mt-1 text-lg font-semibold text-foreground sm:text-xl">
                {exp.role}
                <span className="text-muted-foreground"> · {exp.company}</span>
              </h3>

              <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                {exp.summary}
              </p>

              <ul className="mt-3 grid max-w-2xl gap-1.5 sm:grid-cols-2">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm text-foreground/80">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {exp.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border bg-background px-2 py-0.5 font-mono-label text-[0.6rem] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}