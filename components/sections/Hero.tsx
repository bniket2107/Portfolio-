'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight, ArrowDown, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profileData } from '@/constants';
import PremiumButton from '@/components/PremiumButton';

const ease = [0.22, 1, 0.36, 1] as const;

const ROLES = [
  'Django Full Stack Developer',
  'MERN Developer',
  'React Developer',
  'Backend Engineer',
  'REST API Specialist',
  'Problem Solver',
];

const SOCIALS = [
  { label: 'GitHub', href: profileData.github, Icon: FaGithub },
  { label: 'LinkedIn', href: profileData.linkedin, Icon: FaLinkedinIn },
  { label: 'Email', href: `mailto:${profileData.email}`, Icon: Mail },
];

export default function Hero() {
  const reduce = useReducedMotion();

  // Role rotation (disabled for reduced motion — shows the first role static)
  const [roleIndex, setRoleIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 2800);
    return () => clearInterval(t);
  }, []);

  // Mouse-follow radial glow (fine pointer + motion allowed only)
  const leftRef = useRef<HTMLDivElement>(null);
  const gx = useMotionValue(-1000);
  const gy = useMotionValue(-1000);
  const spX = useSpring(gx, { stiffness: 150, damping: 20 });
  const spY = useSpring(gy, { stiffness: 150, damping: 20 });
  const [showGlow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return window.matchMedia('(pointer: fine)').matches;
  });
  const onLeftMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = leftRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    gx.set(e.clientX - r.left);
    gy.set(e.clientY - r.top);
  };

  const firstName = profileData.name.split(' ')[0];
  const nameChars = [...firstName];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Ambient — quiet, static (section-wide) */}
      <div className="pointer-events-none absolute inset-0 -z-10 dot-bg opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[55vh] wash" aria-hidden="true" />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* ───────── LEFT — redesigned ───────── */}
          <div
            ref={leftRef}
            onMouseMove={onLeftMove}
            className="relative isolate text-center lg:text-left"
          >
            {/* Soft background glow + mouse-follow glow + noise (behind content) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-10 -z-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
            />
            {showGlow && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -z-10 -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: spX,
                  top: spY,
                  width: 380,
                  height: 380,
                  background:
                    'radial-gradient(circle, rgba(255,66,54,0.14), transparent 62%)',
                }}
              />
            )}
            <div className="noise-overlay" aria-hidden="true" />

            {/* Floating accent shape */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-24 -z-10 size-2 rounded-full bg-accent/40"
              animate={reduce ? {} : { y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center lg:items-start">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                               className="mb-6"
              >
                <motion.span
                  animate={reduce ? {} : { y: [0, -3, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono-label text-[0.62rem] text-foreground/90 shadow-[0_0_24px_-6px_rgba(16,185,129,0.35)] backdrop-blur-md"
                >
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Available for Opportunities
                </motion.span>
              </motion.div>

              {/* Greeting */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease }}
                className="font-mono-label text-muted-foreground"
              >
                Hi, I&apos;m
              </motion.p>

              {/* Name — blur reveal, character by character */}
              <h1 className="mt-2 whitespace-nowrap text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                {nameChars.map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.5, delay: 0.25 + i * 0.04, ease }}
                  >
                    {ch === ' ' ? ' ' : ch}
                  </motion.span>
                ))}
              </h1>

              {/* Animated underline beneath the name */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.85, ease }}
                style={{ originX: 0 }}
                className="mt-3 h-1 w-28 origin-left rounded-full bg-gradient-to-r from-accent to-accent-bright"
              />

              {/* Role rotation — blur / fade / slide, not a typewriter */}
              <div className="mt-6 flex h-8 items-center justify-center overflow-hidden lg:justify-start">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease }}
                    className="text-lg font-medium text-foreground sm:text-xl"
                  >
                    {ROLES[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Description with highlighted tech */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease }}
                className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base"
              >
                I build scalable web applications with{' '}
                <span className="font-medium text-accent">Django</span>,{' '}
                <span className="font-medium text-accent">React</span>,{' '}
                <span className="font-medium text-accent">PostgreSQL</span>,{' '}
                <span className="font-medium text-accent">SQLite</span>, and the{' '}
                <span className="font-medium text-accent">MERN</span> stack — focusing on
                clean architecture, performance, and well-designed APIs.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease }}
                className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center lg:justify-start"
              >
                <PremiumButton href="#work" className="w-full sm:w-auto">
                  View My Projects
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </PremiumButton>
                <PremiumButton
                  href={profileData.resumeUrl}
                  download
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Download Resume
                </PremiumButton>
              </motion.div>

              {/* Socials */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65, ease }}
                className="mt-8 flex items-center gap-3"
              >
                {SOCIALS.map(({ label, href, Icon }) => (
                  <div key={label} className="group relative">
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={label}
                      className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:rotate-[3deg] hover:border-accent/40 hover:text-accent hover:shadow-[0_10px_26px_-8px_rgba(255,66,54,0.55)]"
                    >
                      <Icon className="size-4" />
                    </a>
                    {/* Tooltip */}
                    <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-foreground px-2 py-1 text-[0.65rem] font-medium text-background opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      {label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* ───────── RIGHT — portrait (untouched) ───────── */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-xs sm:max-w-sm">
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <Image
                  src={profileData.imageUrl}
                  alt={`Portrait of ${profileData.name}`}
                  width={640}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#work"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6, ease }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground sm:flex"
        aria-label="Scroll to work"
      >
        <span className="font-mono-label text-[0.6rem]">Scroll</span>
        <ArrowDown className="size-4" />
      </motion.a>
    </section>
  );
}