import type { MetadataRoute } from 'next';

/** /robots.txt — allow everything, point crawlers at the single sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: 'https://webredone.com/sitemap.xml',
  };
}
