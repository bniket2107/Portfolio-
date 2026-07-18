export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  start: string; // ISO-ish for sorting, e.g. "2026-07"
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
}

export interface ProjectResult {
  metric: string;
  label: string;
}

export interface ProjectLayer {
  name: string;
  tech: string[];
  note: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  tagline: string; // one-line positioning
  year: string;
  role: string;
  type: string; // e.g. "Full-Stack SaaS", "Frontend"
  summary: string;
  problem: string;
  solution: string;
  architecture: ProjectLayer[];
  challenges: string[];
  features: string[];
  results: ProjectResult[];
  tech: string[];
  stack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  accent?: string; // optional per-project accent hex
}

export interface TechItem {
  name: string;
  icon: string;
  category: 'language' | 'framework' | 'database' | 'tool' | 'frontend' | 'backend';
}

export interface StackLayer {
  name: string;
  caption: string;
  items: string[];
}

export interface Principle {
  title: string;
  body: string;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  start: string;
  description?: string;
  grade?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
  index: string;
}

export interface ProfileData {
  name: string;
  title: string;
  position: string; // precise one-liner for hero
  location: string;
  description: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  imageUrl: string;
  available: boolean;
}

export interface CommandItem {
  id: string;
  label: string;
  hint?: string;
  group: string;
  href?: string;
  external?: boolean;
  action?: string;
  keywords?: string;
}