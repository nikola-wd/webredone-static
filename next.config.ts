import type { NextConfig } from 'next';

import withMDX from '@next/mdx';

const nextConfig: NextConfig = withMDX()({
  /* config options here */
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx', 'md'],
  // Live WordPress URLs all end with a trailing slash; keep exact URL parity
  // (canonicals, og:url, sitemap) by mirroring that here.
  trailingSlash: true,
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
    // Old Yoast sitemap URLs (already submitted to search engines) → the
    // single Next.js sitemap. See docs/adr/0002-single-sitemap.md.
    const sitemaps = [
      '/sitemap_index.xml',
      '/page-sitemap.xml',
      '/post-sitemap.xml',
      '/portfolio-sitemap.xml',
      '/category-sitemap.xml',
      '/page-category-sitemap.xml',
    ].map(source => ({ source, destination: '/sitemap.xml', permanent: true }));

    // 301s the WordPress site answered with (checked live 2026-12-06), so old
    // links keep working after the domain moves here.
    const wordpress: [string, string][] = [
      ['/home', '/'],
      ['/author/admin', '/'],
      ['/author/andjela', '/'],
      [
        '/blog/content-management-system-cms-what-is-wordpress-de-facto-standard-cms-and-why-your-website-should-run-on-it',
        '/blog/what-is-cms-content-management-system/',
      ],
      [
        '/blog/website-load-time-optimization-why-it-matters-for-your-online-business',
        '/blog/website-load-time-optimization-and-why-it-matters/',
      ],
      [
        '/blog/what-is-responsive-web-design-the-benefits-of-redesigning-your-website',
        '/blog/what-is-responsive-web-design/',
      ],
    ];

    return [
      ...sitemaps,
      ...wordpress.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
});

export default nextConfig;
