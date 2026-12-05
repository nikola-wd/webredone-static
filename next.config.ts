import type { NextConfig } from 'next';

import withMDX from '@next/mdx';

const nextConfig: NextConfig = withMDX()({
  /* config options here */
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx', 'md'],
  // Live WordPress URLs all end with a trailing slash; keep exact URL parity
  // (canonicals, og:url, sitemap) by mirroring that here.
  trailingSlash: true,
});

export default nextConfig;
