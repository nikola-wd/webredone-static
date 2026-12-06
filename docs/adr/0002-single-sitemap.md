# 0002. One sitemap.xml instead of Yoast's sitemap index

- **Status:** Accepted
- **Date:** 2026-12-05
- **Decided by:** Nikola Ivanov

## Context

The live WordPress site (checked 2026-12-05) uses Yoast SEO:

- `https://webredone.com/robots.txt` points crawlers at
  `https://webredone.com/sitemap_index.xml`.
- `/sitemap.xml` 301-redirects to `/sitemap_index.xml`, which lists child
  sitemaps: `page-sitemap.xml`, `post-sitemap.xml`, `portfolio-sitemap.xml`,
  `category-sitemap.xml`, `page-category-sitemap.xml`.

This Next.js port had no sitemap and no robots.txt.

The site has ~100 URLs. The sitemap protocol allows up to 50,000 URLs per
file (<https://www.sitemaps.org/protocol.html>), so splitting is not needed.

## Decision

- `app/sitemap.ts` → one `/sitemap.xml` (Next.js metadata route,
  <https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap>).
  Built from the same data the pages use: services, case studies, blog posts,
  every `app/data/theme-redone/**/index.mdx`, legal pages. URLs are absolute
  with a trailing slash (matching canonicals). `lastmod` is each page's own
  `dateModified` / `updatedAt`, not build time. Case studies and posts list
  their hero/featured image (`image:image`).
- `app/robots.ts` → `/robots.txt`: allow all, `Sitemap:` the single file.
- Category archives and `/sitemap/` (HTML sitemap page) are not ported, so
  they are not listed.
- ~~`next.config.ts` permanently redirects the old Yoast URLs to
  `/sitemap.xml`.~~ Removed 2026-12-06 at Nikola's request: the site has
  **no redirects** in code. Old Yoast sitemap URLs return 404.
- Five Theme Redone frontmatter `updatedAt` values were placeholders
  (`2024-10-15` / date-only); they now hold the live Yoast lastmod values.

## Consequences

- New pages appear in the sitemap automatically when their data/MDX exists.
  Hard-coded pages (home, about, services, contact) need their date updated
  in `app/sitemap.ts` when their content changes.
- Verified locally: 99 URLs, all return 200; every URL shared with the live
  sitemaps has the same lastmod. Differences from live: `/sitemap/` dropped,
  `/blog/use-react-in-a-wordpress-theme/` added (not in live post sitemap).

## Follow-ups

- After launch, submit `https://webredone.com/sitemap.xml` in Google Search
  Console / Bing Webmaster Tools and remove the old `sitemap_index.xml`
  entry there.

## Open questions

- None.
