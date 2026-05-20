import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/schema';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = ['/', '/services', '/blog', '/contact'];

  return routes.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency: path === '/blog' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
