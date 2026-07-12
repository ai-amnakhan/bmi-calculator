import { Inter } from 'next/font/google';
import { SITE_URL, SITE_NAME } from '@/lib/site';
import './globals.css';

/**
 * next/font self-hosts the font files at build time — no request to Google
 * at runtime, no layout shift (it sets `font-display: swap` and size-adjust
 * automatically). This is the Core-Web-Vitals-friendly way to load fonts.
 */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

/**
 * Next.js Metadata API — this object is turned into <head> tags at BUILD
 * time, so the tags are present in the static HTML that crawlers download.
 *
 * SEO notes on each field:
 *  - title:        primary keyword first, brand-ish suffix after. ~60 chars.
 *  - description:  the "ad copy" shown in search results. ~155 chars,
 *                  includes the keyword and a reason to click.
 *  - metadataBase: base URL that relative URLs below (canonical, og:image)
 *                  are resolved against.
 *  - alternates.canonical: tells search engines the official URL of this
 *                  page, protecting against duplicate-content issues
 *                  (e.g. ?utm_source=... variants).
 *  - openGraph / twitter: control how the link looks when shared on social
 *                  platforms (Facebook, LinkedIn, X, WhatsApp...).
 */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'BMI Calculator – Free Body Mass Index Calculator (Metric & Imperial)',
  description:
    'Free BMI calculator: enter your height and weight in metric or imperial units to instantly get your Body Mass Index, WHO category, and healthy range.',
  keywords: ['BMI calculator', 'body mass index', 'BMI chart', 'healthy weight'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    title: 'BMI Calculator – Free Body Mass Index Calculator',
    description:
      'Instantly calculate your BMI in metric or imperial units and see where you fall on the WHO body mass index scale.',
    images: [
      {
        url: '/og-image.png', // 1200×630 social preview image in /public
        width: 1200,
        height: 630,
        alt: 'BMI Calculator – free Body Mass Index tool',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BMI Calculator – Free Body Mass Index Calculator',
    description:
      'Instantly calculate your BMI in metric or imperial units and see where you fall on the WHO scale.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/** Sets the browser UI color on mobile (the bar around the page). */
export const viewport = {
  themeColor: '#4f46e5',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
