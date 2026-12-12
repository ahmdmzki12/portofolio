import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { serif, sans } from "@/lib/fonts";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Preloader from "@/components/ui/Preloader";
import "./globals.css";

const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), {
  ssr: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ahmdmzki.my.id'),
  title: {
    default: 'Ahmad Muzaki — Web Developer & Founder STUBIA.ID',
    template: '%s | Ahmad Muzaki',
  },
  description:
    'Full-stack web developer and founder of STUBIA.ID specializing in React.js, Next.js, TypeScript, and modern web applications. Portfolio, engineering projects, and UTBK/CPNS guides.',
  keywords: [
    'Ahmad Muzaki',
    'Web Developer Indonesia',
    'Full-Stack Developer',
    'Frontend Developer',
    'React.js',
    'Next.js Developer',
    'TypeScript',
    'STUBIA.ID',
    'Platform Belajar UTBK',
    'Persiapan SNBT',
    'Panduan CPNS',
  ],
  authors: [{ name: 'Ahmad Muzaki', url: 'https://ahmdmzki.my.id' }],
  creator: 'Ahmad Muzaki',
  publisher: 'Ahmad Muzaki',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://ahmdmzki.my.id',
    types: {
      'application/rss+xml': 'https://ahmdmzki.my.id/feed.xml',
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://ahmdmzki.my.id',
    siteName: 'Ahmad Muzaki',
    title: 'Ahmad Muzaki — Web Developer & Founder STUBIA.ID',
    description:
      'Full-stack web developer specializing in React.js, Next.js, and modern digital experiences with clean code.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmad Muzaki — Web Developer & Founder STUBIA.ID',
    description:
      'Full-stack web developer specializing in React.js, Next.js, and modern digital experiences with clean code.',
    creator: '@ahmdmzki',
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

const globalJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://ahmdmzki.my.id/#website',
      url: 'https://ahmdmzki.my.id',
      name: 'Ahmad Muzaki — Web Developer',
      description:
        'Full-stack web developer and founder of STUBIA.ID specializing in React.js, Next.js, and modern web technologies.',
      inLanguage: 'id-ID',
      publisher: {
        '@id': 'https://ahmdmzki.my.id/#person',
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://ahmdmzki.my.id/#person',
      name: 'Ahmad Muzaki',
      url: 'https://ahmdmzki.my.id',
      jobTitle: 'Full-Stack Web Developer',
      description:
        'Full-stack web developer and founder of STUBIA.ID. Crafting modern web applications with React, Next.js, and clean code.',
      sameAs: [
        'https://github.com/ahmdmzkiid',
        'https://stubia.id',
      ],
      founder: {
        '@type': 'Organization',
        name: 'STUBIA.ID',
        url: 'https://stubia.id',
      },
      knowsAbout: [
        'Web Development',
        'Frontend Development',
        'Backend Development',
        'React.js',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'PostgreSQL',
        'Node.js',
        'UTBK SNBT',
      ],
    },
  ],
};

const themeScript = `
  (function() {
    try {
      var savedTheme = localStorage.getItem('theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var theme = savedTheme || (prefersDark ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Ahmad Muzaki — Blog RSS Feed"
          href="/feed.xml"
        />
      </head>
      <body className="antialiased">
        <Preloader />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-bg focus:text-ink focus:border focus:border-border focus:rounded-full focus:font-sans focus:text-xs focus:shadow-md"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>
          <Navbar />
          <ThemeToggle />
          <CustomCursor />
          {children}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
