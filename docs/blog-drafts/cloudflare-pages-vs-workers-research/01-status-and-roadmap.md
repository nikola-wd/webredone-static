Checked: 21 December 2026

# Cloudflare Pages vs Workers: status and roadmap

Summary:
1. Cloudflare's docs tell new projects to start with Workers, not Pages (Pages docs home and Get started page).
2. Pages is not labelled deprecated. The April 2025 blog says it "will continue to be supported", but all new feature work goes to Workers.
3. I found no end date or sunset for Pages on any page I opened.
4. Cloudflare publishes an official Pages-vs-Workers matrix, inside the "Migrate from Pages to Workers" guide (last updated 2026-11-30).
5. Pages is ahead on few things (custom domains outside Cloudflare zones, file-based routing, Pages Plugins, branch deploy controls, Early Hints). Workers has many more (Durable Objects directly, Workflows, Containers, Cron, Logs, Vite plugin).

Method note: pages were fetched with a tool that summarises the page with a small model, not a raw browser. Quotes below are what the tool returned as exact text. Dates marked "dateModified" come from the page's structured data, not from visible text. Footnotes in the matrix came back paraphrased, so they are paraphrases, marked as such.

---

## 1. What each product is, in Cloudflare's words

- **Pages.** URL: https://developers.cloudflare.com/pages/ (dateModified 2026-11-28). Quote: "Deploy static and full-stack applications to the Cloudflare global network with Cloudflare Pages."
- **Workers.** URL: https://developers.cloudflare.com/workers/ (dateModified 2026-12-16). Quote: "A serverless platform for building, deploying, and scaling apps across Cloudflare's global network".
- **Workers static assets.** URL: https://developers.cloudflare.com/workers/static-assets/ (dateModified 2026-11-30). Quote: "You can upload static assets (HTML, CSS, images and other files) as part of your Worker". Cloudflare handles caching and serving them (paraphrase). The page says nothing about Pages.
- **How they relate.** Migration guide intro (https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/, 2026-11-30), quotes: "You can deploy full-stack applications, including front-end static assets and back-end APIs," and "Like Pages, requests for static assets on Workers are free". Paraphrase: Pages Functions are billed at Workers rates. Workers has extra features (Durable Objects, Workflows, Containers, Cron Triggers, fuller observability).

## 2. Official recommendation for new projects

Cloudflare says: start with Workers.

- Pages docs home, https://developers.cloudflare.com/pages/ (2026-11-28). Quote: "For new static sites and full-stack applications, start with Cloudflare Workers." Page metadata description says: "For new static and full-stack applications, use Cloudflare Workers." Existing Pages users are pointed to a migration guide. (I could not confirm from the tool output whether this is a visible banner or body text. Treat as "stated at the top of the Pages docs".)
- Pages Get started, https://developers.cloudflare.com/pages/get-started/ (2026-11-30). Same sentence: "For new static sites and full-stack applications, start with Cloudflare Workers."
- Blog, https://blog.cloudflare.com/full-stack-development-on-cloudflare-workers/ (published 8 April 2025, page modified 22 July 2026). Quote: "you should start with Workers".
- Known issues page, https://developers.cloudflare.com/pages/platform/known-issues/ (2026-12-17): for full control of Browser Integrity Check, "serve your site with Workers static assets" (partial quote), with a link to the migration guide.

## 3. Status of Pages

- **Deprecated?** NOT stated. The Pages docs home does not label it deprecated (checked 21 Dec 2026).
- **Supported?** Yes. Blog (8 Apr 2025), quote: "Cloudflare Pages will continue to be supported".
- **Getting features?** Cloudflare said it will not. Same blog, quote: "all of our investment, optimizations, and feature work will be dedicated to improving Workers". Evidence of small Pages changes still shipping, from https://developers.cloudflare.com/changelog/product/pages/: 19 Nov 2026 versions kept 30 days; 10 Nov 2026 GitHub repo listing; 23 Oct 2026 build images reject compromised eMudhra certificates; 11 Aug 2026 skips superseded queued builds; 23 Jan 2026 file limit raised to 100,000 on paid plans. These are maintenance and limits, no new Pages-only features that I could see.
- **End date / sunset:** No end date or sunset is published on any page I opened. I did not find a "maintenance mode" label on a Cloudflare page. A web search summary said "maintenance mode", but that came from third-party posts and is not verified.
- Sept 2024 post said "Pages remains fully supported" (paraphrase of https://blog.cloudflare.com/builder-day-2024-announcements/).

## 4. Dated timeline

| Date | Event | Source |
|---|---|---|
| 26 Sep 2024 | Static asset hosting on Workers in open beta. Workers Builds in open beta (free in beta, billing planned for GA early 2025). Pages "remains fully supported"; Cloudflare says it is narrowing the feature gap and plans ways to migrate Pages projects to Workers. A compatibility matrix was published. | https://blog.cloudflare.com/builder-day-2024-announcements/ |
| 8 Apr 2025 | "Your frontend, backend, and database now in one Cloudflare Worker". "Start with Workers"; Pages "will continue to be supported"; all feature work goes to Workers. | https://blog.cloudflare.com/full-stack-development-on-cloudflare-workers/ |
| 2 Apr 2025 | Workers Builds moved to a new pricing model (mentioned in the 8 Apr post). | same |
| 17 Mar 2025 | Changelog: "Retry Pages & Workers Builds Directly from GitHub". | https://developers.cloudflare.com/changelog/product/pages/ |
| 23 Jan 2026 | Pages file limit raised to 100,000 on paid plans. | Pages changelog |
| 23 Apr 2026 | Migration guides index last updated (Pages, Firebase, GitHub Pages, Netlify, Vercel to Workers). | https://developers.cloudflare.com/workers/static-assets/migration-guides/ |
| 22 Jul 2026 | The April 2025 blog post was last modified (dateModified). | blog page |
| 11 Aug, 23 Oct, 10 Nov, 19 Nov 2026 | Pages changelog entries listed in section 3. | Pages changelog |
| 17 Nov 2026 | Cloudflare CLI (cf) 1.0 release candidate: `cf deploy ./dist` creates an assets-only Worker. | https://developers.cloudflare.com/changelog/product/workers/ |
| 28-30 Nov 2026 | Pages docs home, Get started, migration guide and static assets pages updated with the "start with Workers" wording. (dateModified only; I cannot tell when the wording was first added.) | pages above |
| 8 Dec 2026 | cf CLI 1.0 generally available; static deploys apply default `.assetsignore` rules. | Workers changelog |
| 17 Dec 2026 | Pages known-issues page updated. | known-issues page |

Workers static assets GA date: NOT VERIFIED. Search found the Sept 2024 beta and a later post saying beta since September 2024, but no GA announcement. Workers Builds GA date: NOT VERIFIED. The Workers changelog fetch only covered late 2026 entries (read the first 100,000 of 112,170 characters).

## 5. Official compatibility matrix

Page: https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/ (section "Compatibility matrix", dateModified 2026-11-30). The old URL https://developers.cloudflare.com/workers/static-assets/compatibility-matrix/ serves the same migration guide content. Table rows copied as returned by the fetch.

| Feature | Workers | Pages |
|---|---|---|
| **Writing, testing, deploying code** | | |
| Cloudflare Vite plugin | Supported | Unsupported |
| Rollbacks | Supported | Supported |
| Gradual Deployments | Supported | Unsupported |
| Preview URLs | Supported | Supported |
| Testing tools | Supported | Supported |
| Local Development | Supported | Supported |
| Remote Development (`--remote`) | Supported | Unsupported |
| Quick Editor in Dashboard | Supported | Unsupported |
| **Static assets** | | |
| Early Hints | Unsupported, workaround available (note 1) | Supported |
| Custom HTTP headers for static assets | Supported | Supported |
| Middleware | Supported (note 2) | Supported |
| Redirects | Supported | Supported |
| Smart Placement | Supported | Supported |
| Serve assets on a path | Supported | Unsupported |
| **Observability** | | |
| Workers Logs | Supported | Unsupported |
| Logpush | Supported | Unsupported |
| Tail Workers | Supported | Unsupported |
| Real-time logs | Supported | Supported |
| Source Maps | Supported | Supported (note 3) |
| **Runtime APIs and compute models** | | |
| Node.js Compatibility Mode | Supported | Supported |
| Durable Objects | Supported | Unsupported, workaround available (note 4) |
| Workflows | Supported | Unsupported, workaround available (note 5) |
| Containers | Supported | Unsupported |
| Cron Triggers | Supported | Unsupported |
| **Bindings** | | |
| AI | Supported | Supported |
| Analytics Engine | Supported | Supported |
| Assets | Supported | Supported |
| Browser Run | Supported | Supported |
| D1 | Supported | Supported |
| Email Workers | Supported | Unsupported |
| Environment Variables | Supported | Supported |
| Hyperdrive | Supported | Supported |
| Image Resizing | Supported | Unsupported |
| KV | Supported | Supported |
| mTLS | Supported | Supported |
| Queue Producers | Supported | Supported |
| Queue Consumers | Supported | Unsupported |
| R2 | Supported | Supported |
| Rate Limiting | Supported | Unsupported |
| Secrets | Supported | Supported |
| Secrets Store | Supported | Unsupported |
| Service bindings | Supported | Supported |
| Vectorize | Supported | Supported |
| **Builds (CI/CD)** | | |
| Monorepos | Supported | Supported |
| Build Watch Paths | Supported | Supported |
| Build Caching | Supported | Supported |
| Deploy Hooks | Supported | Supported |
| Branch Deploy Controls | Unsupported, workaround available (note 6) | Supported |
| Custom Branch Aliases | Supported (note 7) | Supported |
| **Pages Functions** | | |
| File-based Routing | Unsupported, workaround available (note 8) | Supported |
| Pages Plugins | Unsupported, workaround available (note 9) | Supported |
| **Domain configuration** | | |
| Custom domains | Supported | Supported |
| Custom subdomains | Supported | Supported |
| Custom domains outside Cloudflare zones | Unsupported | Supported |
| Non-root routes | Supported | Unsupported |

Footnotes (PARAPHRASED by the fetch tool, not verbatim; open the page before quoting):
1. Early Hints: works on Workers if the zone setting is on and your Worker sends `Link` headers.
2. `run_worker_first` controls whether the Worker runs before assets. With patterns, unmatched requests may still invoke the Worker; those invocations are billed.
3. Pages Functions source maps need explicit opt-in and only apply to real-time logs. Workers uploads them by default from Wrangler 4.150.0.
4. Pages Durable Objects need a separate Worker, bound in production and preview. Workers is "simpler and recommended" (quoted phrase).
5. Pages Workflows live in a separate Worker, called via Service Binding or `fetch()`. Inside a Static Assets Worker is "simpler and recommended".
6. Workers Builds supports preview builds with less configurability than Pages.
7. Custom branch aliases on Workers use custom domain Preview URLs at `<preview-name>.<your-domain>`; Cloudflare creates a wildcard DNS record and certificate.
8. Many frameworks implement file-based routing. Wrangler can also compile a `functions/` folder into a Worker. The guide also says (quote): "we do recommend considering using another framework if you wish to continue to use file-based routing" (partial).
9. Wrangler can compile Pages Functions into a Worker. From scratch, add the same via code or framework plugins.

## 6. Differences, per the docs today

Pages does, Workers does not (or only with a workaround):
- Custom domains on hostnames outside Cloudflare zones (Workers: Unsupported).
- Early Hints (workaround: send Link headers).
- Branch deploy controls (Workers Builds has fewer options).
- File-based routing for Functions (workaround: framework or `wrangler pages functions build`).
- Pages Plugins (workaround: compile or rewrite).

Workers does, Pages does not:
- Cloudflare Vite plugin, gradual deployments, remote dev (`--remote`), dashboard Quick Editor.
- Serve assets on a path; non-root routes.
- Workers Logs, Logpush, Tail Workers.
- Containers, Cron Triggers.
- Email Workers, Image Resizing, Queue consumers, Rate Limiting, Secrets Store bindings.
- Durable Objects and Workflows defined directly in the same Worker (Pages needs a separate Worker).

Same on both: rollbacks, preview URLs, headers, redirects, Smart Placement, Node.js compat, AI, D1, KV, R2, Hyperdrive, Vectorize, service bindings, monorepos, build caching, deploy hooks, custom domains.

Caveat: the guide also says Cache Rules do not cache Worker-generated responses; use Workers Cache with `Cache-Control` (paraphrase). Static asset requests are free on both; Functions/`run_worker_first` invocations are billed as Workers.

## 7. What Cloudflare says to existing Pages users

- Official migration guide exists: https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/ (2026-11-30). Linked from the Pages docs home, Get started and known-issues pages.
- Tone (paraphrase of the guide): "Most migrations are straightforward." Nothing I opened forces migration or sets a deadline.
- Steps (paraphrase): deployments and asset versions, framework adapters, add a Wrangler config (`name`, `compatibility_date`, `assets.directory`), set SPA/404 handling explicitly, add `.assetsignore`, convert Functions (`_worker.js`, `functions/`, `_routes.json` to `run_worker_first`), configure the `ASSETS` binding, move variables/secrets, switch to `wrangler dev`/`deploy` (port 8788 to 8787), switch CI to Workers Builds (`CF_PAGES` becomes `WORKERS_CI`), enable preview URLs, `_headers`/`_redirects` still work in the asset directory, staged custom-domain cutover keeping the Pages project as rollback, then delete the Pages project.
- The guide has a heading "Migrate your project using an AI coding assistant" (heading only; content not read).
- Other migration guides on the index (2026-04-23): Firebase Hosting, GitHub Pages, Netlify, Vercel to Workers.
- Whether Cloudflare says "keep using Pages" for existing projects: the blog says Pages "will continue to be supported". No page I opened says existing projects must move.

---

## Not verified

- Workers static assets GA date (only Sept 2024 beta found).
- Workers Builds GA date.
- Whether the Pages docs "start with Workers" line is a visible banner or body text, and when it was first added (only dateModified values seen).
- Exact verbatim text of matrix footnotes 1-9 (fetch tool paraphrased them).
- Content of the "Migrate using an AI coding assistant" section.
- Any 2026 Cloudflare blog post about Pages' future (searched; none found, not exhaustive).
- Workers changelog entries beyond the first 100,000 characters (older 2025-2026 items).
- Any "maintenance mode" wording on a Cloudflare page (only seen in third-party search summaries).
- Whether Pages Functions/Pages billing details changed in 2026 (pricing is covered by another researcher).
- Cloudflare GitHub repos and cloudflare.com pages were not checked.

## Sources

- https://developers.cloudflare.com/pages/
- https://developers.cloudflare.com/pages/get-started/
- https://developers.cloudflare.com/pages/platform/known-issues/
- https://developers.cloudflare.com/workers/
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/
- https://developers.cloudflare.com/workers/static-assets/compatibility-matrix/
- https://developers.cloudflare.com/changelog/product/pages/
- https://developers.cloudflare.com/changelog/product/workers/
- https://blog.cloudflare.com/full-stack-development-on-cloudflare-workers/
- https://blog.cloudflare.com/builder-day-2024-announcements/
- Leads only, not relied on: third-party posts found by search (brycewray.com, mecanik.dev, and others).
- Not found (404): https://developers.cloudflare.com/workers/platform/pages-migration-guides/ and https://blog.cloudflare.com/builder-day-2025-announcements/
