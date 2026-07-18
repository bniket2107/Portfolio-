'use client';

import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import type { Project } from '@/types';
import Reveal from '@/components/Reveal';

export default function CaseStudy({ project }: { project: Project }) {
  return (
    <article className="surface-raised relative overflow-hidden rounded-2xl">
      {/* Accent edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" aria-hidden="true" />

      <div className="p-6 sm:p-8">
        {/* Header */}
        <Reveal className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono-label text-[0.58rem] text-accent">
              <span className="size-1.5 rounded-full bg-accent" />
              Featured
            </span>
            <span className="font-mono-label text-muted-foreground">{project.type}</span>
            <span className="font-mono-label text-muted-foreground-dim">·</span>
            <span className="font-mono-label text-muted-foreground">{project.year}</span>
          </div>

          <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </h3>
          <p className="max-w-2xl text-pretty text-sm text-muted-foreground">{project.tagline}</p>
        </Reveal>

        <div className="my-6 h-px w-full bg-border" />

        {/* Problem + Solution */}
        <Reveal className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h4 className="font-mono-label text-muted-foreground">Problem</h4>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="font-mono-label text-muted-foreground">Solution</h4>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.solution}</p>
          </div>
        </Reveal>

        {/* Features */}
        <Reveal className="mt-6 flex flex-col gap-3">
          <h4 className="font-mono-label text-muted-foreground">Key features</h4>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/85">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span className="leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Stack + link */}
        <Reveal className="mt-6 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-background px-2 py-0.5 font-mono-label text-[0.58rem] text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex shrink-0 gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-bright"
              >
                <FaGithub className="size-4" />
                <span>View GitHub</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}