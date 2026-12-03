import type { MetadataRoute } from 'next';

import { SITE_URL } from './site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL('/', SITE_URL).href, lastModified: '2026-12-03' }];
}
