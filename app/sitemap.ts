import type { MetadataRoute } from 'next';
import { updates } from '@/data/updates';
import { absoluteUrl } from '@/lib/seo';

const staticRoutes = [
  { path: '/', priority: 1 },
  { path: '/music', priority: 0.9 },
  { path: '/videos', priority: 0.9 },
  { path: '/merch', priority: 0.85 },
  { path: '/updates', priority: 0.8 },
  { path: '/about', priority: 0.7 },
  { path: '/contact', priority: 0.7 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: route.priority
    })),
    ...updates.map((update) => ({
      url: absoluteUrl(`/updates/${update.slug}`),
      lastModified: new Date(`${update.date}T00:00:00`),
      changeFrequency: 'monthly' as const,
      priority: update.featured ? 0.75 : 0.65
    }))
  ];
}
