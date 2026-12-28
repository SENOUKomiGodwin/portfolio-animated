import type { MetadataRoute } from 'next';
import { siteData } from '@/content/site-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projets', '/a-propos', '/contact', ...siteData.projects.map((p) => `/projets/${p.slug}`)];
  return paths.map((path) => ({ url: `${siteData.url}${path}` }));
}
