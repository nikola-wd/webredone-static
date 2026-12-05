import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/app/lib/blog';
import { portfolioCaseStudies } from '@/app/data/portfolio/caseStudies';
import { serviceDetails } from '@/app/data/services/serviceDetails';

/**
 * Single /sitemap.xml for the whole site (replaces Yoast's sitemap_index.xml
 * + child sitemaps — see docs/adr/0002-single-sitemap.md).
 *
 * URLs are absolute and end with "/" to match canonicals (trailingSlash: true).
 * lastModified = the page's own dateModified (same values the live Yoast
 * sitemaps report), never build time.
 */
const SITE = 'https://webredone.com';

const url = (p: string) => `${SITE}${p === '/' ? '/' : `${p.replace(/\/$/, '')}/`}`;
const abs = (src: string) => (src.startsWith('http') ? src : `${SITE}${src}`);
const newest = (dates: string[]) =>
  dates.reduce((a, b) => (new Date(b) > new Date(a) ? b : a));

function legalDate(name: string): string {
  const file = path.join(process.cwd(), 'app/data/legal', `${name}.mdx`);
  return matter(fs.readFileSync(file, 'utf8')).data.dateModified;
}

/** Every app/data/theme-redone/**\/index.mdx → its URL (dir path = URL). */
function themeRedonePages(): MetadataRoute.Sitemap {
  const root = path.join(process.cwd(), 'app/data/theme-redone');
  const out: MetadataRoute.Sitemap = [];
  const walk = (dir: string, parts: string[]) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(path.join(dir, e.name), [...parts, e.name]);
      else if (e.name === 'index.mdx') {
        const { data } = matter(fs.readFileSync(path.join(dir, e.name), 'utf8'));
        out.push({
          url: url(['/theme-redone', ...parts].join('/')),
          lastModified: data.updatedAt,
        });
      }
    }
  };
  walk(root, []);
  return out.sort((a, b) => a.url.localeCompare(b.url));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  return [
    { url: url('/'), lastModified: '2022-08-21T19:21:40+00:00' },
    { url: url('/about-us'), lastModified: '2019-02-14T19:11:42+00:00' },
    { url: url('/services'), lastModified: '2019-02-14T19:12:16+00:00' },
    ...serviceDetails.map(s => ({
      url: url(`/services/${s.slug}`),
      lastModified: s.dateModified,
    })),
    {
      url: url('/portfolio'),
      lastModified: newest(portfolioCaseStudies.map(c => c.seo.dateModified)),
    },
    ...portfolioCaseStudies.map(c => ({
      url: url(`/portfolio/${c.slug}`),
      lastModified: c.seo.dateModified,
      images: [abs(c.heroImage)],
    })),
    {
      url: url('/blog'),
      lastModified: newest(posts.map(p => p.dateModified)),
    },
    ...posts.map(p => ({
      url: url(`/blog/${p.slug}`),
      lastModified: p.dateModified,
      images: p.image?.local ? [abs(p.image.local)] : undefined,
    })),
    ...themeRedonePages(),
    { url: url('/contact-us'), lastModified: '2019-09-23T03:18:47+00:00' },
    { url: url('/privacy-policy'), lastModified: legalDate('privacy-policy') },
    { url: url('/terms-of-use'), lastModified: legalDate('terms-of-use') },
  ];
}
