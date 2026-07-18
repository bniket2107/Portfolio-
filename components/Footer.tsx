'use client';

import { ArrowUp } from 'lucide-react';
import { navLinks, profileData } from '@/constants';

export default function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Name + tagline */}
          <div className="max-w-sm">
            <a href="#hero" className="text-sm font-medium text-foreground">
              {profileData.name}
            </a>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
              {profileData.position}
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profileData.resumeUrl}
                  download
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Résumé
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex justify-end border-t border-border pt-6">
          <a
            href="#hero"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <span className="flex size-7 items-center justify-center rounded-full border border-border transition-colors group-hover:border-accent/40 group-hover:text-accent">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}