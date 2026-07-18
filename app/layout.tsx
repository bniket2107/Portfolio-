import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://niketbhalerao.dev'),
  title: {
    default: 'Niket Bhalerao — Full Stack Developer',
    template: '%s — Niket Bhalerao',
  },
  description:
    'Full Stack Developer specializing in Django, Django REST Framework, React, and PostgreSQL. I build scalable, production-grade web applications with clean architecture and secure, well-designed APIs.',
  keywords: [
    'Niket Bhalerao',
    'Full Stack Developer',
    'Django Developer',
    'React Developer',
    'Backend Engineer',
    'Python',
    'Django REST Framework',
    'PostgreSQL',
    'Next.js',
    'TypeScript',
    'Multi-tenant',
    'Software Engineer',
  ],
  authors: [{ name: 'Niket Bhalerao' }],
  creator: 'Niket Bhalerao',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://niketbhalerao.dev',
    title: 'Niket Bhalerao — Full Stack Developer',
    description:
      'Full Stack Developer specializing in Django, React, and PostgreSQL. Building scalable, production-grade web applications with clean architecture.',
    siteName: 'Niket Bhalerao',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Niket Bhalerao — Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Niket Bhalerao — Full Stack Developer',
    description:
      'Full Stack Developer specializing in Django, React, and PostgreSQL. Building scalable, production-grade web applications.',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Niket Bhalerao',
              url: 'https://niketbhalerao.dev',
              jobTitle: 'Full Stack Developer',
              description:
                'Full Stack Developer specializing in Django, Django REST Framework, React, and PostgreSQL.',
              sameAs: [
                'https://github.com/bniket2107',
                'https://www.linkedin.com/in/bniket2107',
              ],
              knowsAbout: [
                'Django',
                'Django REST Framework',
                'React',
                'Next.js',
                'TypeScript',
                'PostgreSQL',
                'Full Stack Development',
                'Backend Development',
                'Multi-tenant Architecture',
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:ring-2 focus:ring-accent"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}