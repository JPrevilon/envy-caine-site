import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { siteConfig } from '@/data/site';
import { absoluteUrl, getSiteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'ENVY CAINE | Official Site',
    template: '%s | ENVY CAINE'
  },
  description: siteConfig.description,
  alternates: {
    canonical: absoluteUrl('/')
  },
  openGraph: {
    title: 'ENVY CAINE | Official Site',
    description: siteConfig.description,
    url: absoluteUrl('/'),
    siteName: siteConfig.name,
    images: [
      {
        url: absoluteUrl('/assets/generated/og-home.png'),
        width: 1200,
        height: 630,
        alt: 'ENVY CAINE official site preview image'
      }
    ],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ENVY CAINE | Official Site',
    description: siteConfig.description,
    images: [absoluteUrl('/assets/generated/og-home.png')]
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/apple-touch-icon.png'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
