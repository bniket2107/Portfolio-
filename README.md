# Niket Bhalerao — Portfolio

A premium, Awwwards-quality personal portfolio built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion + GSAP
- **Icons:** Lucide React + React Icons
- **Smooth Scroll:** Lenis
- **Typography:** Geist (next/font)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Project Structure

```
app/                  # Next.js App Router
  layout.tsx          # Root layout with metadata, fonts, structured data
  page.tsx            # Main page assembling all sections
  globals.css         # Global styles, theme, animations
  robots.ts           # SEO robots.txt
  sitemap.ts          # SEO sitemap.xml
components/
  sections/           # Page sections (Hero, About, Experience, etc.)
  ui/                 # shadcn/ui components
  Navbar.tsx          # Responsive navigation
  Footer.tsx          # Minimal footer
  CustomCursor.tsx    # Custom cursor effect
  LoadingScreen.tsx   # Initial loading animation
  ScrollProgress.tsx  # Scroll progress indicator
  ScrollToTop.tsx     # Back to top button
  SmoothScroll.tsx    # Lenis smooth scroll wrapper
  AnimatedBackground.tsx  # Particle background
  SectionReveal.tsx   # Scroll reveal animation
constants/            # Data constants (experience, projects, etc.)
hooks/                # Custom React hooks
lib/                  # Utility functions
types/                # TypeScript types
public/               # Static assets
```

## Customization

1. **Profile Image:** Replace `public/images/profile.svg` with your photo (JPG/PNG)
2. **Resume:** Place your resume PDF at `public/resume/Niket_Bhalerao_Resume.pdf`
3. **Data:** Edit `constants/index.ts` to update your info
4. **Theme Colors:** Edit CSS variables in `app/globals.css`

## Deployment

Deploy on [Vercel](https://vercel.com) for the best experience:

```bash
npx vercel
```

## License

MIT