# 0003. Host on Vercel (main = production, develop = staging), indexing off by default

- **Status:** Accepted
- **Date:** 2026-12-06
- **Decided by:** Nikola Ivanov

## Context

The Next.js port needs hosting with a production and a staging environment
before `webredone.com` is repointed from WordPress. Until the domain moves,
neither environment may be indexed by search engines, or Google would see
duplicate content next to the live WordPress site.

- Vercel team `nikolawds-projects` is on the Pro plan (dashboard, 2026-12-06).
- Pro teams can create Custom Environments such as `staging`, each with its
  own tracked branch, domain and variables
  (<https://vercel.com/docs/deployments/environments>).
- Vercel builds on the **major** Node version from `engines.node`; a range
  like `>=22.0.0` selects the latest major
  (<https://vercel.com/docs/functions/runtimes/node-js/node-js-versions>).
- Google: `noindex` only works if the crawler can fetch the page — a
  robots.txt `Disallow` hides the `noindex`; `X-Robots-Tag: noindex` works
  for any response; with conflicting rules the more restrictive applies
  (<https://developers.google.com/search/docs/crawling-indexing/block-indexing>,
  <https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag>).

## Decision

- New Vercel project `webredone-static`, Git-connected to
  `nikola-wd/webredone-static`.
  - `main` → **Production**.
  - `develop` → custom environment **staging**.
- `main` and `develop` both start from `redesign-2026` (fast-forward; no
  history rewritten).
- `next.config.ts` sends `X-Robots-Tag: noindex, nofollow` on every response
  unless the build has `SITE_INDEXING=on`. robots.txt keeps `Allow: /` so
  crawlers can see the header. The page `<meta name="robots" content="index…">`
  stays (live parity); the header wins because it is more restrictive.
- `SITE_INDEXING` was unset at first; set to `on` on Production on
  2026-12-06 when webredone.com moved to Vercel (staging stays noindexed).
- `engines.node` = `24.x` (was `>=24.22.2`, which would build on Node 26).
  `.nvmrc` keeps the exact local version.

## Setup as built (2026-12-06)

- Production: <https://webredone-static.vercel.app> (branch `main`).
- Staging: <https://webredone-static-staging.vercel.app> (custom environment
  `staging`, branch `develop`; the 1 custom environment included in Pro,
  $0). Vercel Authentication (default Deployment Protection) asks for a
  Vercel login on it and on all preview URLs.
- Vercel refused to deploy until two vulnerable packages were upgraded:
  Next.js 15.1.0 → 15.1.12 (CVE-2025-66478; first patched 15.1.x is
  15.1.9 per <https://vercel.link/CVE-2025-66478>) and next-mdx-remote
  5.0.0 → 6.0.0 (CVE-2026-0969, <https://vercel.link/CVE-2026-0969>).
  v6 strips MDX JS expressions by default; `app/lib/mdxOptions.ts` sets
  `blockJS: false` because our MDX is repo content that uses expression
  props (`blockDangerousJS` stays on). All 99 pages rendered identically
  before/after (text, images, code blocks, tables, links).

## Consequences

- Push to `develop` → staging deploy; push to `main` → production deploy.
- Nothing is indexable until someone sets `SITE_INDEXING=on` on Production
  and redeploys.

## Follow-ups

- Full domain-move checklist (DNS findings, Cloudflare steps, blockers):
  [`docs/domain-move-to-vercel.md`](../domain-move-to-vercel.md).

- When `webredone.com` points at Vercel: add the domain to Production, set
  `SITE_INDEXING=on` (Production only), redeploy, check the header is gone,
  then submit `/sitemap.xml` (ADR 0002).
- Deployment-time redirects still to port from WordPress (`/home/`,
  `/author/*`, legacy blog slugs).

- `npm audit` still lists Next.js advisories fixed only in 15.5.x
  (image-optimizer cache/content injection, middleware redirect SSRF, …).
  Upgrade from 15.1 to the latest 15.x as its own change.

## Open questions

- None.
