'use client';

import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '@/constants';
import type { Project } from '@/types';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import CaseStudy from '@/components/CaseStudy';

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.05}>
      <a
        href={project.github ?? '#'}
        target={project.github ? '_blank' : undefined}
        rel={project.github ? 'noopener noreferrer' : undefined}
        className="group block"
      >
        <div className="grid grid-cols-1 gap-4 border-b border-border py-7 transition-colors hover:border-foreground/20 sm:grid-cols-12 sm:items-baseline sm:gap-6">
          {/* Index + title */}
          <div className="sm:col-span-6">
            <div className="flex items-baseline gap-3">
              <span className="font-mono-label text-muted-foreground-dim">
                {String(index + 2).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-semibold text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                {project.title}
              </h3>
            </div>
            <p className="mt-1.5 max-w-md text-pretty text-sm text-muted-foreground">
              {project.tagline}
            </p>
          </div>

          {/* Meta */}
          <div className="sm:col-span-3">
            <div className="font-mono-label text-[0.6rem] text-muted-foreground">
              {project.type}
            </div>
            <div className="mt-1 font-mono-label text-[0.6rem] text-muted-foreground-dim">
              {project.year} · {project.role}
            </div>
          </div>

          {/* Stack + link */}
          <div className="sm:col-span-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-border bg-background px-1.5 py-0.5 font-mono-label text-[0.58rem] text-muted-foreground"
                >
                  {t}
                </span>
              ))}
              {project.tech.length > 4 && (
                <span className="font-mono-label text-[0.58rem] text-muted-foreground-dim">
                  +{project.tech.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Arrow */}
          <div className="hidden sm:col-span-12 sm:flex sm:justify-end">
            <span className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-accent">
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

export default function Work() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured.id);

  return (
    <section id="work" className="relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="Work"
          title={
            <>
              Selected work,
              <br className="hidden sm:block" /> built end-to-end.
            </>
          }
          intro="A few projects I owned end to end. The first is the one I’m proudest — a multi-tenant platform where the hard part was keeping each company’s data separate."
        />

        <div className="mt-10 lg:mt-14">
          <CaseStudy project={featured} />
        </div>

        {/* More work */}
        <div className="mt-16 lg:mt-20">
          <Reveal className="mb-2 flex items-center gap-3">
            <h3 className="font-mono-label text-muted-foreground">More work</h3>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </Reveal>

          <div>
            {rest.map((p, i) => (
              <ProjectRow key={p.id} project={p} index={i} />
            ))}
          </div>

          {/* GitHub CTA */}
          <Reveal className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-pretty text-sm text-muted-foreground">
              More on GitHub — including experiments, scaffolds, and the occasional
              weekend rebuild.
            </p>
            <a
              href="https://github.com/bniket2107"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm text-foreground transition-colors hover:border-accent/40 hover:text-accent"
            >
              <FaGithub className="size-4" />
              <span>See all repositories</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}