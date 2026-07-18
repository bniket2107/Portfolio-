'use client';

import { stackLayers } from '@/constants';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

export default function Stack() {
  return (
    <section id="stack" className="relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Stack"
          title={
            <>
              The tools I reach for,
              <br className="hidden sm:block" /> by layer.
            </>
          }
          intro="Less a list of logos, more a map of where I spend my time. Backend is home base; everything else supports it."
        />

        <Reveal className="mt-14 overflow-hidden rounded-2xl border border-border bg-card lg:mt-20">
          <ul className="divide-y divide-border">
            {stackLayers.map((layer, i) => (
              <li
                key={layer.name}
                className="grid gap-4 p-6 transition-colors hover:bg-secondary/40 sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-7"
              >
                <div className="sm:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-label text-muted-foreground-dim">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">{layer.name}</h3>
                  </div>
                  <p className="mt-1.5 max-w-xs text-pretty text-sm text-muted-foreground">
                    {layer.caption}
                  </p>
                </div>

                <div className="sm:col-span-8">
                  <div className="flex flex-wrap gap-1.5">
                    {layer.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-sm text-foreground/85 transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}