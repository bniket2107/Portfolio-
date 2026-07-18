'use client';

import { ArrowUpRight } from 'lucide-react';
import { profileData } from '@/constants';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

const socials = [
  { label: 'GitHub', href: profileData.github },
  { label: 'LinkedIn', href: profileData.linkedin },
  { label: 'Email', href: `mailto:${profileData.email}` },
];

export default function Contact() {
  return (
    <section id="contact" className="relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s work
              <br className="hidden sm:block" /> together.
            </>
          }
          intro="I&apos;m open to full-stack roles and contract work, especially anything multi-tenant or API-heavy. The fastest way to reach me is email — I reply within a day."
        />

        <Reveal
          delay={0.05}
          className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-14"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {s.label}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>

          <div className="font-mono-label text-[0.62rem] text-muted-foreground-dim">
            {profileData.location} · available remote
          </div>
        </Reveal>
      </div>
    </section>
  );
}