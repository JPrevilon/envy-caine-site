import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';

const fallbackSiteUrl = siteConfig.domain;
const ogImagePath = '/assets/generated/og-home.png';

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || fallbackSiteUrl).replace(/\/$/, '');
}

export function absoluteUrl(path = '/') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = ogImagePath
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const fullTitle = title === 'ENVY CAINE | Official Site' ? title : `${title} | ENVY CAINE`;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: 'ENVY CAINE official site preview image'
        }
      ],
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl]
    }
  };
}

export function createHomeMetadata(): Metadata {
  const metadata = createPageMetadata({
    title: 'ENVY CAINE | Official Site',
    description: siteConfig.description,
    path: '/'
  });

  return {
    ...metadata,
    title: {
      absolute: 'ENVY CAINE | Official Site'
    }
  };
}
