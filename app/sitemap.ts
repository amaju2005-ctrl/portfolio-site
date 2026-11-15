import type { MetadataRoute } from 'next';

import { SITE_URL } from './site-config';

const routes = ['/', '/homeplate', '/twenty', '/buddy-up', '/writing'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route === '/' ? '' : route}`,
    lastModified: new Date('2026-11-15'),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }));
}
