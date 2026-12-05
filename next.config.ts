import type { NextConfig } from 'next';

import withMDX from '@next/mdx';

const nextConfig: NextConfig = withMDX()({
  /* config options here */
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx', 'md'],
  // Live WordPress URLs all end with a trailing slash; keep exact URL parity
  // (canonicals, og:url, sitemap) by mirroring that here.
  trailingSlash: true,
  // Old Yoast sitemap URLs (already submitted to search engines) → the
  // single Next.js sitemap. See docs/adr/0002-single-sitemap.md.
  // Search indexing is OFF unless SITE_INDEXING=on at build time (set only on
  // Vercel Production once the domain points here). Off = every response gets
  // `X-Robots-Tag: noindex, nofollow`; robots.txt stays crawlable so bots can
  // see it. See docs/adr/0003-vercel-hosting-and-indexing.md.
  async headers() {
    if (process.env.SITE_INDEXING === 'on') return [];
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    return [
      '/sitemap_index.xml',
      '/page-sitemap.xml',
      '/post-sitemap.xml',
      '/portfolio-sitemap.xml',
      '/category-sitemap.xml',
      '/page-category-sitemap.xml',
    ].map(source => ({ source, destination: '/sitemap.xml', permanent: true }));
  },
});

export default nextConfig;
