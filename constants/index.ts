import type {
  Experience,
  Project,
  StackLayer,
  Principle,
  Education,
  NavLink,
  ProfileData,
  CommandItem,
} from '@/types';

export const profileData: ProfileData = {
  name: 'Niket Bhalerao',
  title: 'Full Stack Developer',
  position: 'Full-stack engineer building Django APIs and React interfaces that scale.',
  location: 'Nashik, India · Remote',
  description:
    'I design and build production web applications end-to-end — secure REST APIs with Django, performant interfaces with React, and the data models in between. I care about clean architecture, tenant isolation, and software that stays maintainable as it grows.',
  email: 'bniket2107@gmail.com',
  github: 'https://github.com/bniket2107',
  linkedin: 'https://www.linkedin.com/in/bniket2107',
  resumeUrl: '/resume/Niket_Bhalerao_Resume.pdf',
  imageUrl: '/images/profile.png',
  available: true,
};

export const navLinks: NavLink[] = [
  { label: 'Work', href: '#work', index: '01' },
  { label: 'Experience', href: '#experience', index: '02' },
  { label: 'Stack', href: '#stack', index: '03' },
  { label: 'Contact', href: '#contact', index: '04' },
];

export const principles: Principle[] = [
  {
    title: 'Plan the data first',
    body: 'Before I write a single view, I model the data and the boundaries. Get that right and the interface on top is the easy part.',
  },
  {
    title: 'Keep tenants apart',
    body: 'In a multi-tenant app the rule is simple: no one ever sees another company’s data. I enforce that at the database layer — not by hoping every developer remembers to check.',
  },
  {
    title: 'Build the API first',
    body: 'A clean API outlives any one interface. I design it first and treat the UI as just one of its customers.',
  },
  {
    title: 'Ship less, better',
    body: 'The best interface removes a step instead of adding an animation. I build the smallest thing that actually solves the problem.',
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    company: 'Flexodyn Solutions',
    role: 'Full Stack Developer',
    period: 'Jul 2026 — Present',
    start: '2026-07',
    location: 'Remote',
    summary:
      'Building and architecting production applications with Django, React, and PostgreSQL — owning backend systems and the REST APIs that feed them.',
    highlights: [
      'Architecting Django backends and DRF REST APIs for production workloads',
      'Designing PostgreSQL schemas and query patterns for multi-tenant data',
      'Integrating React frontends against versioned API contracts',
      'Shipping features end-to-end, from data model to interface',
    ],
    stack: ['Django', 'Django REST Framework', 'PostgreSQL', 'React', 'Tailwind CSS', 'Docker'],
    current: true,
  },
  {
    id: 2,
    company: 'Ukvalley Technologies',
    role: 'MERN Developer',
    period: 'Nov 2025 — Jul 2026',
    start: '2025-11',
    location: 'Remote',
    summary:
      'Built full-stack MERN applications with AI integration and payment processing for marketing and SaaS use cases.',
    highlights: [
      'Developed MERN SaaS with role-based workflows, approvals, and task management',
      'Integrated Razorpay for subscription and payment flows',
      'Added AI-assisted content generation to the platform',
      'Designed REST APIs consumed by React clients',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay'],
  },
  {
    id: 3,
    company: 'Infinity Techno Solutions',
    role: 'React Developer Intern',
    period: 'Feb 2025 — Nov 2025',
    start: '2025-02',
    location: 'On-site',
    summary:
      'Built responsive React applications, including a sports turf booking platform with role-based dashboards and real-time availability.',
    highlights: [
      'Built a multi-role sports turf booking platform in React',
      'Implemented dynamic dashboards, filtering, and slot availability',
      'Worked against REST APIs with clean, responsive UI',
    ],
    stack: ['React', 'Bootstrap', 'JavaScript', 'REST APIs'],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    slug: 'multi-tenant-ecommerce',
    title: 'Multi-Tenant E-Commerce Platform',
    tagline: 'One shared codebase powering many independent stores.',
    year: '2026',
    role: 'Full Stack — Architecture, API, UI',
    type: 'Full-Stack SaaS',
    summary:
      'Many companies, one shared app — each with its own store and its data kept separate.',
    problem:
      'A separate app per company is expensive; sharing one risks data leaking between companies.',
    solution:
      'One Django app and one PostgreSQL database, shared by all, with each company’s data isolated at the database layer. Each company gets its own products, cart, orders, and users, behind a versioned REST API with JWT and roles.',
    architecture: [
      {
        name: 'Client',
        tech: ['React', 'Vite', 'Tailwind CSS'],
        note: 'The front end. Each role sees the screens that matter to it.',
      },
      {
        name: 'API',
        tech: ['Django', 'Django REST Framework', 'JWT'],
        note: 'A versioned REST API — the contract the front end talks to.',
      },
      {
        name: 'Tenancy',
        tech: ['Tenant middleware', 'Custom managers'],
        note: 'One shared database; every query is filtered by company automatically.',
      },
      {
        name: 'Access',
        tech: ['JWT', 'RBAC'],
        note: 'Three roles, each scoped to its own company.',
      },
      {
        name: 'Data',
        tech: ['PostgreSQL', 'Relational models'],
        note: 'A normalized schema for products, carts, orders, companies, and users.',
      },
      {
        name: 'Infra',
        tech: ['Docker', 'Env config'],
        note: 'Docker, with config from environment variables.',
      },
    ],
    challenges: [
      'Keep each company’s data separate at the database layer — so it can’t leak by mistake.',
      'Let each company admin manage only their own store.',
      'Run many independent stores from one shared codebase.',
    ],
    features: [
      'Per-company product catalog and store',
      'Cart and order management',
      'JWT login and three-tier role-based access',
      'Versioned REST API',
      'Row-level tenant isolation at the query layer',
    ],
    results: [
      { metric: '1', label: 'shared codebase, many stores' },
      { metric: '3', label: 'role tiers, company-scoped' },
      { metric: '100%', label: 'tenant isolation at the ORM layer' },
      { metric: 'REST', label: 'decoupled API' },
    ],
    tech: ['Django', 'DRF', 'React', 'PostgreSQL', 'JWT', 'Tailwind CSS', 'Vite'],
    stack: ['Django', 'Django REST Framework', 'PostgreSQL', 'React', 'Vite', 'Tailwind CSS', 'JWT', 'Docker'],
    github: 'https://github.com/bniket2107/EcommerceDjango',
    featured: true,
    accent: '#ff4236',
  },
  {
    id: 2,
    slug: 'growth-valley',
    title: 'Growth Valley',
    tagline: 'AI-assisted sales-funnel management for marketing agencies.',
    year: '2025',
    role: 'Full Stack — MERN',
    type: 'SaaS',
    summary:
      'An AI-powered SaaS for marketing agencies to run sales funnels — with role-based workflows, task management, approvals, JWT authentication, a subscription architecture, and AI-assisted content generation.',
    problem:
      'Agencies juggle funnels, tasks, and approvals across clients in spreadsheets and chat. There’s no single place to move a lead through a pipeline, approve work, and bill for it.',
    solution:
      'A MERN app with role-based workflows and an approval step, JWT login, and subscriptions. A local AI model helps write content, so teams move faster without leaving the app.',
    architecture: [
      {
        name: 'Client',
        tech: ['React', 'Tailwind CSS'],
        note: 'Role-aware workflows, task boards, and an approval pipeline.',
      },
      {
        name: 'API',
        tech: ['Node.js', 'Express.js', 'JWT'],
        note: 'REST API with auth, roles, and subscription-gated routes.',
      },
      {
        name: 'Services',
        tech: ['Razorpay'],
        note: 'AI-assisted content generation; Razorpay for subscriptions and payments.',
      },
      {
        name: 'Data',
        tech: ['MongoDB'],
        note: 'Document store for flexible funnel and task shapes.',
      },
    ],
    challenges: [
      'Modeling an approval pipeline that flexes across different agency workflows.',
      'Gating features behind a subscription state without leaking them client-side.',
      'Adding AI-assisted content generation without a hard external dependency.',
    ],
    features: [
      'Role-based workflows and task management',
      'Approval pipeline for agency work',
      'JWT authentication and subscription architecture',
      'AI-assisted content generation',
      'Razorpay payment and subscription integration',
    ],
    results: [
      { metric: 'MERN', label: 'full-stack, shipped end-to-end' },
      { metric: 'AI', label: 'assisted content generation' },
      { metric: 'JWT', label: 'auth with subscription gating' },
    ],
    tech: ['MERN', 'Tailwind CSS', 'JWT', 'Razorpay'],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Razorpay'],
    github: 'https://salesfunnel.b100x.in/login',
  },
  {
    id: 3,
    slug: 'sports-turf-booking',
    title: 'Sports Turf Booking',
    tagline: 'Multi-role booking platform with real-time slot availability.',
    year: '2025',
    role: 'Frontend — React',
    type: 'Frontend',
    summary:
      'A responsive React application for booking sports turfs — supporting multiple user roles, booking slots, dashboards, filtering, and real-time availability updates.',
    problem:
      'Booking a turf means phone calls, double-booked slots, and no visibility into what’s actually free. Ground owners and players need one shared view of availability.',
    solution:
      'A responsive React app with role-based dashboards, live slot availability, and filters — so finding and booking a turf takes a few taps.',
    architecture: [
      {
        name: 'Client',
        tech: ['React', 'Bootstrap'],
        note: 'Responsive, multi-role UI with dashboards and live availability.',
      },
      {
        name: 'API',
        tech: ['REST APIs', 'JavaScript'],
        note: 'Consumed slot and booking endpoints with filtering.',
      },
    ],
    challenges: [
      'Representing live slot availability without stale double-bookings.',
      'Designing dashboards that serve several roles from one codebase.',
    ],
    features: [
      'Multi-role dashboards (owner, player, admin)',
      'Live slot availability and booking',
      'Filtering by location, time, and turf type',
      'Responsive, mobile-first layout',
    ],
    results: [
      { metric: 'Multi-role', label: 'dashboards from one codebase' },
      { metric: 'Live', label: 'slot availability and booking' },
    ],
    tech: ['React', 'Bootstrap', 'JavaScript', 'REST APIs'],
    stack: ['React', 'Bootstrap', 'JavaScript', 'REST APIs'],
    github: 'https://github.com/bniket2107/TurfBook',
  },
];

export const stackLayers: StackLayer[] = [
  {
    name: 'Backend',
    caption: 'Where I’m strongest — APIs, auth, and data modeling.',
    items: ['Django', 'Django REST Framework', 'Node.js', 'Express.js', 'REST APIs', 'JWT', 'RBAC', 'MERN'],
  },
  {
    name: 'Frontend',
    caption: 'Interfaces that stay fast and readable as they grow.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3', 'Redux'],
  },
  {
    name: 'Data',
    caption: 'Relational first, document when the shape demands it.',
    items: ['PostgreSQL', 'MongoDB', 'SQLite', 'Database Design', 'ORM'],
  },
  {
    name: 'Languages',
    caption: 'Typed where it pays off, dynamic where it moves fast.',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'C++'],
  },
  {
    name: 'Tooling',
    caption: 'The day-to-day — version control, containers, and shipping.',
    items: ['Git', 'GitHub', 'Docker', 'Linux', 'Postman', 'VS Code', 'Figma'],
  },
];

export const education: Education[] = [
  {
    id: 1,
    degree: 'BE — Electronics & Telecommunication Engineering',
    institution: 'Pune Institute of Computer Technology, Pune',
    period: '2020 — 2024',
    start: '2020',
  },
  {
    id: 2,
    degree: 'H.S.C — Science',
    institution: 'RNC Arts, JDB Commerce, NSC Science College, Nashik',
    period: '2018 — 2020',
    start: '2018',
  },
];

export const commandItems: CommandItem[] = [
  { id: 'nav-work', label: 'Go to Work', group: 'Navigation', href: '#work', keywords: 'work projects case studies' },
  { id: 'nav-experience', label: 'Go to Experience', group: 'Navigation', href: '#experience', keywords: 'experience jobs career' },
  { id: 'nav-stack', label: 'Go to Stack', group: 'Navigation', href: '#stack', keywords: 'stack skills technologies' },
  { id: 'nav-contact', label: 'Go to Contact', group: 'Navigation', href: '#contact', keywords: 'contact email hire' },
  { id: 'act-resume', label: 'Download Résumé', group: 'Actions', href: '/resume/Niket_Bhalerao_Resume.pdf', keywords: 'resume cv download pdf' },
  { id: 'act-email', label: 'Email me', group: 'Actions', href: 'mailto:bniket2107@gmail.com', external: true, keywords: 'email contact mail' },
  { id: 'act-github', label: 'Open GitHub', group: 'Actions', href: 'https://github.com/bniket2107', external: true, keywords: 'github code source' },
  { id: 'act-linkedin', label: 'Open LinkedIn', group: 'Actions', href: 'https://www.linkedin.com/in/bniket2107', external: true, keywords: 'linkedin profile' },
  { id: 'act-top', label: 'Back to top', group: 'Actions', href: '#hero', keywords: 'top home scroll' },
];

export const siteConfig = {
  url: 'https://niketbhalerao.dev',
  name: profileData.name,
  title: `${profileData.name} — ${profileData.title}`,
  description: profileData.description,
  ogImage: '/images/og-image.png',
  links: {
    github: profileData.github,
    linkedin: profileData.linkedin,
    email: `mailto:${profileData.email}`,
  },
};