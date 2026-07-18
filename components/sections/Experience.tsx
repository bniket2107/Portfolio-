'use client';

import { education, experiences } from '@/constants';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import Timeline from '@/components/Timeline';

export default function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title={
            <>
              A short path,
              <br className="hidden sm:block" /> moving fast.
            </>
          }
          intro="Three roles in under two years — from React intern to full-stack engineer owning Django backends. Each one expanded the surface I was responsible for."
        />

        <div className="mt-10 lg:mt-14">
          <Timeline items={experiences} />
        </div>

        {/* Background — education, folded in */}
        <div className="mt-16 lg:mt-20">
          <Reveal className="mb-6 flex items-center gap-3">
            <h3 className="font-mono-label text-muted-foreground">Background</h3>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
            {education.map((edu) => (
              <Reveal key={edu.id} className="bg-card p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-label text-[0.6rem] text-accent">{edu.period}</span>
                  {edu.grade && (
                    <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono-label text-[0.58rem] text-muted-foreground">
                      {edu.grade}
                    </span>
                  )}
                </div>
                <h4 className="mt-3 text-base font-semibold text-foreground">{edu.degree}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
                {edu.description && (
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {edu.description}
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}