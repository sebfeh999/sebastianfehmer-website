import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/fuer-menschen', '/fuer-fuehrung-organisation', '/ueber-mich', '/arbeitsweise', '/impulse', '/kontakt'].map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.8,
  }));
}
