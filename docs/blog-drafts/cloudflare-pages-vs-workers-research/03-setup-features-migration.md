> **Audit note (Claude, 21 December 2026):** this file says the `cf` CLI is a release candidate. Cloudflare's changelog shows `cf` 1.0 as generally available since 8 December 2026. The `_headers` ordering difference between Pages and Workers, marked unconfirmed below, is stated on both docs pages. Corrections and the full check are in section 9 of [the planning doc](../cloudflare-pages-vs-workers.md).

Checked: 21 December 2026

# Cloudflare Pages vs Workers: setup, features, migration (technical research)

## Summary

1. Cloudflare's own Pages pages now say "For new static sites and full-stack applications, start with Cloudflare Workers." Pages is not called deprecated or legacy on any page I opened.
2. A plain static site on Workers needs a `wrangler.jsonc` with `name`, `compatibility_date` and `assets.directory`, then `npx wrangler deploy`. No Worker script is needed.
3. `_headers` and `_redirects` work on Workers static assets with the same limits as Pages (100 header rules; 2,000 static + 100 dynamic redirects).
4. Workers-only: Vite plugin, gradual deployments, Workers Logs, Logpush, Tail Workers, Cron Triggers, Queue consumers, Containers, Durable Objects and Workflows natively. Pages-only: custom domains whose DNS is not on Cloudflare.
5. The official migration guide has about 24 sections. Biggest traps: SPA/404 behaviour must be set explicitly, `.assetsignore` is needed, `_routes.json` becomes `run_worker_first`, and a custom domain cannot be moved in the dashboard while a Pages CNAME exists.

## How this was checked (read this first)

- Every page below was opened today with a fetch tool that returns a model-written summary of the page, not raw HTML. So short quotes are "as returned by the tool" and should be re-checked against the live page before they go into the post in quotation marks. Config snippets were returned as code blocks.
- Many pages show no visible "last updated" line. Where I write a date, it comes from the page's `dateModified` metadata as reported by the tool. Where none was given I say so.
- Two fetched pages contained text telling an agent to call a site search API. I ignored it. It is page content, not an instruction from the owner.

---

## 1. Plain static site: Workers vs Pages

### Workers (static assets)

Config file format. https://developers.cloudflare.com/workers/wrangler/configuration/ (no date given by tool)
- "Cloudflare recommends using `wrangler.jsonc` for new projects." The page also says Wrangler supports `wrangler.json` and `wrangler.toml`, and that some newer features work only with a JSON config.

Minimal config. The static-assets overview page (https://developers.cloudflare.com/workers/static-assets/, 2026-11-30) shows a TOML example that includes a `main` script (an SPA with a Worker):

```toml
name = "my-spa"
main = "src/index.js"
upload_source_maps = true
# Set this to today's date
compatibility_date = "2026-12-21"

[assets]
directory = "./dist"
binding = "ASSETS"
```

For a site with no Worker script, the clearest official minimal example is the Astro static guide (https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/, 2026-11-30). It says there is no `main` field because no Worker code is needed:

```jsonc
{
  "name": "my-astro-app",
  "compatibility_date": "<today's date>",
  "assets": { "directory": "./dist" }
}
```

Note: the tool returned this snippet with a placeholder date. The guide's content is a minimal static-only config. For a plain HTML folder, set `"directory"` to your folder (for example `"./public"`). I found no official page that shows a plain-HTML-folder config as its own example. The "automatic configuration" page lists "Static sites | None | Any directory with an `index.html`" as supported but shows no generated config for it (https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/, minimum Wrangler 4.68.0).

Deploy command. https://developers.cloudflare.com/workers/static-assets/get-started/ (dateModified 2026-11-12)
```sh
npm create cloudflare@latest -- my-static-site
cd my-static-site
npx wrangler dev
npx wrangler deploy
```
- Quote: "The `wrangler deploy` will build and deploy your project."
- Existing project without a config: `npx wrangler deploy` detects the project, asks you to confirm, and generates `wrangler.jsonc` (automatic-configuration page above). `npx wrangler setup` only configures, `npx wrangler setup --dry-run` previews, `--yes` skips the prompt.

New: `cf` CLI. See item 9 and item 10. A React guide page tells you to run `cf init`, `cf dev`, `cf deploy` (https://developers.cloudflare.com/workers/framework-guides/web-apps/react/). A 17 Nov 2026 changelog says `cf deploy ./dist` deploys a folder of static assets as an assets-only Worker (https://developers.cloudflare.com/changelog/post/2026-11-17-release-candidate/). It is a release candidate (1.0.0-rc.1), so I would not build a tutorial on it yet.

### Pages

Create and deploy a folder with Wrangler. https://developers.cloudflare.com/pages/get-started/direct-upload/
```sh
npx wrangler pages project create
npx wrangler pages deploy <BUILD_OUTPUT_DIRECTORY>
```
The same page says new static sites should use Workers Static Assets.

Git route for static HTML. https://developers.cloudflare.com/pages/framework-guides/deploy-anything/ (dateModified 2026-11-30)
- Build command `exit 0`, output directory = folder with the site files, a top-level `index.html` must exist.
- Quote (as returned): "For new static HTML sites, use Workers Static Assets or automatic configuration".

Pages Wrangler config (optional). https://developers.cloudflare.com/pages/functions/wrangler-configuration/ (dateModified 2026-11-30)
```jsonc
{
	"$schema": "./node_modules/wrangler/config-schema.json",
	"name": "my-pages-app",
	"pages_build_output_dir": "./dist",
	"compatibility_date": "YYYY-MM-DD"
}
```
- Needs Wrangler 3.45.0 or higher (3.91.0 for JSON config). Once the file is used, the same fields cannot be edited in the dashboard.
- Only two environments exist, `production` and `preview`. `main` does not apply on Pages. You cannot configure a Queues consumer.

Limits (both products have the same file limits). Workers: https://developers.cloudflare.com/workers/platform/limits/ (dateModified 2026-12-17): 20,000 files Free, 100,000 Paid, 25 MiB per file, Wrangler 4.34.0+ for the higher count. Pages: https://developers.cloudflare.com/pages/platform/limits/: 20,000 files Free; 100,000 on paid plans if you set `PAGES_WRANGLER_MAJOR_VERSION=4`; 25 MiB per file; 100 projects per account; 500 builds/month on Free.

Billing. https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ (2026-11-12): "Requests to static assets are free and unlimited."

---

## 2. Static asset behaviour settings on Workers

All names below are keys inside `assets` in the Wrangler config. Source for the list and defaults: https://developers.cloudflare.com/workers/wrangler/configuration/ (the tool read only the first 100,000 of 123,173 characters of this page; the assets section was inside what it read).

| Key | Allowed values | Default |
|---|---|---|
| `directory` | folder path | none (not needed with the Vite plugin) |
| `binding` | a name, for example `"ASSETS"` | none; only valid when `main` is set |
| `base_path` | URL path prefix | `/` |
| `run_worker_first` | `true`/`false`, or array of up to 100 route patterns with `*` and `!` exceptions | `false` |
| `html_handling` | `"auto-trailing-slash"`, `"force-trailing-slash"`, `"drop-trailing-slash"`, `"none"` | `"auto-trailing-slash"` |
| `not_found_handling` | `"single-page-application"`, `"404-page"`, `"none"` | `"none"` |

### 404 pages
https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/ (dateModified 2026-08-25)
- Set `assets.not_found_handling` to `"404-page"`.
- Quote: "Workers will serve the contents of the nearest `404.html` file with a `404 Not Found` status."
- Lookup (as described): `404.html` at the request's level first, then root `/404.html`. If neither exists, a generic 404 with an empty body.

### Single-page-app fallback
https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/ (dateModified 2026-10-12)
```jsonc
"assets": {
	"directory": "./dist/",
	"not_found_handling": "single-page-application"
}
```
- Unmatched requests get `/index.html` with `200 OK`.
- Navigation requests (`Sec-Fetch-Mode: navigate`) do not invoke a Worker script if you have `not_found_handling` set and the compatibility date is 2025-04-01 or later (flag `assets_navigation_prefers_asset_serving`). Disable with `assets_navigation_has_no_effect`. Opening an API path in the browser address bar then returns HTML.

### Trailing slash and .html handling
https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/ (dateModified 2026-11-30)
- `auto-trailing-slash` (default): `foo.html` served as `/foo`, `foo/index.html` served as `/foo/`. Non-canonical forms redirect with 307.
- `force-trailing-slash`: `/file` redirects to `/file/`, which serves `file.html`.
- `drop-trailing-slash`: `/folder` serves `folder/index.html`, `/folder/` redirects to `/folder`.
- `none`: built-in HTML handling off. `/file.html` is served directly. Everything else depends on `not_found_handling`.

### When does a Worker script run before assets?
https://developers.cloudflare.com/workers/static-assets/routing/worker-script/ (dateModified 2026-11-12) and https://developers.cloudflare.com/workers/static-assets/binding/ (2026-11-30)
- Default: asset first. If no asset matches, the Worker `fetch()` runs.
- `"run_worker_first": true` always runs the Worker first (for logging, auth, HTMLRewriter).
- `"run_worker_first": ["/oauth/callback"]` runs it first only for those routes.
- From the binding page: `run_worker_first = [ "/api/*", "!/api/docs/*" ]`. Max 100 entries, `!` takes precedence.
- Free-tier caveat (billing page above): requests matching `run_worker_first` always invoke the Worker. Over the free limit they get a 429 instead of assets. Negative patterns (`!/...`) still serve assets.
- Worker code can call `env.ASSETS.fetch(request)` to serve assets. The binding applies the same HTML handling and fallbacks.

### Ignoring files: `.assetsignore`
From the migration guide (item 8 below): Pages auto-excluded `node_modules`, `.DS_Store`, `.git`. Workers does not. Add `.assetsignore` in the asset directory. Astro's SSR guide uses a `public/.assetsignore` with `_worker.js` and `_routes.json`.

### How Pages does the same (for the comparison)
https://developers.cloudflare.com/pages/configuration/serving-pages/ (2026-11-30)
- Pages infers behaviour from files. `.html` URLs redirect to extensionless. A folder `index.html` redirects to the folder with trailing slash. Closest `404.html` wins.
- Without a `404.html`, Pages serves root `index.html` with `200` (SPA fallback). A top-level `404.html` turns the SPA fallback off. Workers needs the explicit setting instead (migration guide step "Serving behavior").

---

## 3. `_headers` and `_redirects`

Both work on Workers static assets. The migration guide says: "`_headers` and `_redirects` work natively in Workers with static assets." Keep them in the asset directory.

`_headers`. Workers: https://developers.cloudflare.com/workers/static-assets/headers/ (dateModified 2026-12-16). Pages: https://developers.cloudflare.com/pages/configuration/headers/
- Both: up to 100 header rules, 2,000 characters per line. File is not served.
- Syntax: URL or pattern line, then indented `Name: value` lines. `#` comments. `*` splats and `:name` placeholders. `! Header-Name` removes a header (the space after `!` is required on Workers or deploy fails with HTTP 400, code 100324).
- Duplicate headers are joined with commas.
- Workers page: rules are evaluated in UTF-8 byte order of their patterns, not file order. Pages page (as returned): "rules apply in file order." The two pages describe ordering differently. I could not tell whether behaviour really differs, so treat it as NOT VERIFIED and test before claiming either.
- Both: headers apply to static asset responses only. Quote (Workers): "Custom headers defined in the `_headers` file are not applied to responses generated by your Worker code." Same limit for Pages Functions and SSR.
- Both: redirects win over headers.

`_redirects`. Workers: https://developers.cloudflare.com/workers/static-assets/redirects/ (dateModified 2026-08-25). Pages: https://developers.cloudflare.com/pages/configuration/redirects/
- Both: 2,000 static + 100 dynamic = 2,100; 1,000 characters per rule. Over that, use Bulk Redirects.
- Format `[source] [destination] [code?]`, default 302. Supported codes 301, 302, 303, 307, 308. Status 200 proxies only to relative URLs on your own site.
- Top-most rule wins. Static rules should come first.
- Not applied to requests your Worker code handles (Pages: Functions).
- Pages page lists as not supported: query-parameter matching, domain-level redirects, country/language/cookie rules. The Workers page, as returned, did not list these. Not verified for Workers.

Vite plugin: put the files in the `public` directory (https://developers.cloudflare.com/workers/vite-plugin/reference/static-assets/).

---

## 4. Server code: Pages Functions vs a Worker with an assets binding

Both docs now push Workers. Pages Functions overview (https://developers.cloudflare.com/pages/functions/, dateModified 2026-11-30) recommends Workers with Static Assets for new full-stack apps.

### Pages Functions
- `functions/` folder: file-based routing and middleware. Function requests count toward the Workers plan quota (limits page).
- `_worker.js` ("advanced mode"): https://developers.cloudflare.com/pages/functions/advanced-mode/ (2026-11-30). One file in the output directory. When present, `/functions` is ignored. Must use Module Worker syntax and forward asset requests:
```js
export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname.startsWith("/api/")) {
			// TODO: Add your custom /api/* logic here.
			return new Response("Ok");
		}
		// Otherwise, serve the static assets.
		// Without this, the Worker will error and no assets will be served.
		return env.ASSETS.fetch(request);
	},
};
```
- `_routes.json`: https://developers.cloudflare.com/pages/functions/routing/ (2026-12-06). Pages writes it automatically when it finds a `functions` folder. Once Functions exist, every request invokes a Function unless excluded.
```json
{
	"version": 1,
	"include": ["/*"],
	"exclude": ["/build/*"]
}
```
  - Limits: at least one `include`; max 100 `include` + `exclude` rules combined; each rule max 100 characters. `exclude` always takes priority.

### Worker with assets binding (current route)
- Config: `main` points to the script, `assets.binding` is a name you choose (migration guide: "Pages provided `ASSETS` automatically. Workers requires you to configure it").
- Default order flips. Pages ran Functions before assets by default. Workers serves a matching asset first, then runs the script. Use `run_worker_first` to change this (item 2).
- `binding` is only valid with `main`.
- Differences when translating code (migration guide):
  - `context.request` becomes `request`; `context.env` becomes `env`; `context.waitUntil` becomes `ctx.waitUntil`; `context.next()` becomes `env.ASSETS.fetch(request)`.
  - `context.params` and `context.data`: use a router (for example Hono) or `URLPattern`.
  - `context.passThroughOnException()` falls back to an origin on a Worker Route, not to assets.
  - Pages Plugins (`@cloudflare/pages-plugin-*`): can be compiled as a transition, otherwise replace with standard integrations.
- No file-based routing on Workers. The compatibility matrix marks it as "unsupported with workaround" (use a framework, or compile `functions/` with `npx wrangler pages functions build --outdir=./dist/worker/`).

---

## 5. Git integration and CI

| Item | Pages | Workers (Workers Builds) |
|---|---|---|
| Git hosts | GitHub, GitLab. No self-hosted. (https://developers.cloudflare.com/pages/configuration/git-integration/, 2026-11-28) | GitHub, GitLab, Cloudflare Artifacts, Cursor Origin. No self-hosted GitHub or GitLab. Bitbucket: use external CI. (https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/, no date) |
| Previews | `<hash>.<project>.pages.dev` and branch alias `<branch>.<project>.pages.dev`. Public by default, `X-Robots-Tag: noindex` by default. Only for PRs from the same repo. (https://developers.cloudflare.com/pages/configuration/preview-deployments/, 2026-11-30) | `wrangler preview` creates a Preview per branch: `<preview-name>-<worker-name>.<subdomain>.workers.dev`, plus fixed Deployment URL. (https://developers.cloudflare.com/workers/previews/, 2026-11-30). Separate older "Version URLs" for single versions (https://developers.cloudflare.com/workers/configuration/previews/). |
| PR comments | Preview URLs on PRs; status checks. | GitHub: comment with build status, Preview URLs and history. Quote: "Cloudflare will automatically post a comment on the pull request" (https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/, 2026-11-10). GitLab uses commit statuses. |
| Rollbacks | Dashboard: any successful, not-deleted production deployment. Deployments older than 30 days deleted, except latest 100 and current. (https://developers.cloudflare.com/pages/configuration/rollbacks/) | `wrangler rollback` or dashboard. Last 100 versions only; versions older than 30 days may be deleted. Blocked if a Durable Object class change or a deleted R2/KV/queue sits between versions. (https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/, 2026-11-19) |
| Gradual deploys | Not available (matrix). | Yes, traffic split by percentage, last 100 versions. Static assets can have version skew. (https://developers.cloudflare.com/workers/configuration/versions-and-deployments/gradual-deployments/, 2026-11-30) |
| Build caching | Needs V2/V3 build system. Frameworks: Astro, Docusaurus, Eleventy, Gatsby, Hugo (manual flag), Next.js, Nuxt, SvelteKit, plus npm/yarn/pnpm/bun caches. 10 GB per project; purged 7 days after last read. (https://developers.cloudflare.com/pages/configuration/build-caching/, 2026-11-28) | Same list minus Hugo. Same 10 GB and 7-day rule. (https://developers.cloudflare.com/workers/ci-cd/builds/build-caching/, September 10, 2026) |
| Monorepos | Separate project per app, same repo. Limit 5 Pages projects per repo (can be raised via account team). Needs V2/V3 build system. (https://developers.cloudflare.com/pages/configuration/monorepos/) | One Worker per app, set root directory per Worker, optional build watch paths. No project limit stated on the page. (https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/) |
| Build limits | Free 500 builds/month, Pro 5,000, Business 20,000; 20 min timeout. (https://developers.cloudflare.com/pages/platform/limits/) | Free 3,000 build minutes/month, 1 concurrent; paid 6,000 minutes then $0.005/min, 6 concurrent; 20 min timeout. (https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/, 2026-10-28). Pages counts builds, Workers counts minutes. Not directly comparable. |
| Branch controls | Full "branch deploy controls". | Matrix: "unsupported with workaround", "preview builds exist, with less configurability". |
| Skip build via commit message | Page says a term exists but does not name it. NOT VERIFIED. | Provider pages cover it; I did not find the term. NOT VERIFIED. |
| Retention | Deployments 30 days (latest 100 and current kept). | Builds and logs kept 90 days. |
| Deploy hooks, watch paths | Supported (matrix). | Supported (matrix). |

Workers Builds does not mention being beta on the pages I read ("Beta status: not covered"). NOT VERIFIED either way.

Build env variable mapping (migration guide): `CF_PAGES` becomes `WORKERS_CI`; `CF_PAGES_BRANCH` becomes `WORKERS_CI_BRANCH`; `CF_PAGES_COMMIT_SHA` becomes `WORKERS_CI_COMMIT_SHA`; `CF_PAGES_URL` has no equivalent (use `WORKERS_CI_BUILD_UUID` or your own variable).

Repos with no Wrangler config trigger autoconfig, which opens a PR (Workers Builds overview, https://developers.cloudflare.com/workers/ci-cd/builds/, dateModified 2026-10-28).

---

## 6. Bindings and platform features

Source: compatibility matrix https://developers.cloudflare.com/workers/static-assets/compatibility-matrix/ (dateModified 2026-11-30) and the migration guide https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/. The matrix page was summarised by the tool rather than reproduced row by row. The full list below is from the migration guide's copy of the matrix.

Workers only (not on Pages):
- Cloudflare Vite plugin, Gradual Deployments, Remote Development (`--remote`), Quick Editor
- Serve assets on a path, non-root routes
- Workers Logs, Logpush, Tail Workers
- Containers, Cron Triggers
- Email Workers, Image Resizing, Queue Consumers, Rate Limiting, Secrets Store

Needs a workaround on one side:
- Durable Objects: Pages needs a separate Worker.
- Workflows: Pages needs a separate Worker plus service binding or `fetch()`.
- Early Hints: Workers needs the zone setting and `Link` headers.
- Branch Deploy Controls: less configurable on Workers.
- Custom branch aliases: both; on Workers they use `<preview-name>.<your-domain>` with custom-domain Previews.
- File-based routing and Pages Plugins: Pages only without workaround.

Pages only: custom domains that are not on Cloudflare nameservers.

Both: rollbacks, preview URLs, local dev, custom headers, redirects, middleware, Smart Placement, real-time logs, source maps (Pages: opt-in, real-time logs only), Node.js compatibility, AI, Analytics Engine, Assets, Browser Run, D1, environment variables, Hyperdrive, KV, mTLS, queue producers, R2, secrets, service bindings, Vectorize, monorepos, watch paths, build caching, deploy hooks.

Workers Logs (https://developers.cloudflare.com/workers/observability/logs/workers-logs/, 2026-12-16): enable with `observability.enabled`; kept up to 7 days; `head_sampling_rate` 0 to 1; 256 KB max per log. The page does not say whether it is beta, and says new Workers have it enabled by default per the tool summary.

Other differences:
- Pages Wrangler config cannot define a Queues consumer and allows one AI binding (Pages config page).
- Pages Wrangler config only has `production` and `preview` environments.
- Smart Placement on Workers only takes effect when `main` is set (binding page).
- Migration guide says Pages Functions invocations are "billed at Workers rates" (as summarised). Pricing is covered in the pricing research file.

---

## 7. Framework support (what the docs recommend today)

Workers framework guide index: https://developers.cloudflare.com/workers/framework-guides/ (dateModified 2026-11-28). Pages index: https://developers.cloudflare.com/pages/framework-guides/ (2026-11-30) says "For new static sites and full-stack applications, start with Cloudflare Workers." and still lists 27 frameworks (Hugo, Jekyll, Eleventy, MkDocs and others).

| Framework | Workers guide | What the Workers guide says |
|---|---|---|
| Astro | https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/ (2026-11-30) | Static: `wrangler.jsonc` with `assets.directory: "./dist"`, no adapter. SSR: `npx astro add cloudflare`, adapter `@astrojs/cloudflare`, `main: "./dist/_worker.js/index.js"`, `public/.assetsignore` with `_worker.js` and `_routes.json`. |
| SvelteKit | https://developers.cloudflare.com/workers/framework-guides/web-apps/sveltekit/ (2026-11-05) | `@sveltejs/adapter-cloudflare`. Generated config: `main: .svelte-kit/cloudflare/_worker.js`, `assets.directory: .svelte-kit/cloudflare`. If the build says "Types file not found at worker-configuration.d.ts.", run `npx wrangler types`. |
| Next.js | https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/ (2026-11-05) | "Cloudflare recommends vinext as the default way to run Next.js applications on Cloudflare Workers." OpenNext is for existing OpenNext apps. Static Next.js exports can go on Pages. |
| OpenNext | https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/ (October 12, 2026) | "Cloudflare recommends vinext instead of OpenNext for new Next.js applications on Cloudflare Workers." Scripts `opennextjs-cloudflare build && opennextjs-cloudflare deploy`. Not yet supported: Node.js in Middleware (Next 15.2). |
| Nuxt | https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/nuxt/ (2026-11-05) | Nitro preset `cloudflare` (the migration guide says `cloudflare_module`, not `cloudflare_pages`; the two pages name the preset differently, NOT reconciled). Generated `main: .output/server/index.mjs`, `assets.directory: .output/public`. |
| React Router (formerly Remix) | https://developers.cloudflare.com/workers/framework-guides/web-apps/react-router/ (2026-11-12) | Uses the Vite plugin. "SPA mode is not currently supported with this plugin." Remix 3 has its own guide: https://developers.cloudflare.com/workers/framework-guides/web-apps/remix/ |
| React + Vite (plain SPA) | https://developers.cloudflare.com/workers/framework-guides/web-apps/react/ | Existing project: install `@cloudflare/vite-plugin` and `wrangler`, add the plugin in `vite.config.ts`, set `assets.not_found_handling` to `"single-page-application"`. Optional API Worker with `run_worker_first: ["/api/*"]`. Deploy `npx wrangler deploy`. |
| Hono | https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/hono/ | Migration guide: standard Worker entrypoint with `@cloudflare/vite-plugin`. |
| Others | Docusaurus, Gatsby, Qwik, Solid, Angular, Analog, Waku under `/workers/framework-guides/web-apps/more-web-frameworks/`; Vue, TanStack Start, RedwoodSDK, Vike under `/web-apps/` | Listed in the index. I did not open these guides. |

Migration-guide framework mapping (step 7): Astro `@astrojs/cloudflare`; SvelteKit `@sveltejs/adapter-cloudflare`; Nuxt Nitro `cloudflare_module`; Remix v2 upgrade to React Router v7 with `@cloudflare/vite-plugin`; Next.js "vinext or OpenNext" replaces `@cloudflare/next-on-pages`; Hono standard Worker entrypoint; SolidStart Nitro Workers output.

Static site generators (Hugo, Jekyll, Eleventy, MkDocs, VitePress, Zola): the Pages index lists guides for these. The Workers index has Docusaurus and Gatsby only. For the rest I found no Workers-specific guide. The "static sites" row in the automatic-configuration page (any directory with `index.html`) is the likely route. NOT VERIFIED for each generator.

Vite plugin: https://developers.cloudflare.com/workers/vite-plugin/ (2026-12-09). Lists official support for TanStack Start and React Router v8 with SSR, and use cases for static sites, SPAs, standalone Workers and multi-Worker apps. Mentions a "v2-beta" migration guide, which suggests v2 is beta. I tried to open the likely migration URL and got a 404, so NOT VERIFIED what is in v2. Get started: https://developers.cloudflare.com/workers/vite-plugin/get-started/ (2026-11-18):
```ts
import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
	plugins: [cloudflare({ viteEnvironment: { name: "worker" } })],
	environments: {
		worker: { build: { sourcemap: true } },
	},
});
```
Install `npm i -D vite @cloudflare/vite-plugin wrangler`. Scripts: `"dev": "vite dev"`, `"build": "vite build"`, `"preview": "npm run build && vite preview"`, `"deploy": "npm run build && wrangler deploy"`. With the plugin you do not need `assets.directory`; `vite build` writes a generated `wrangler.json` (https://developers.cloudflare.com/workers/vite-plugin/reference/static-assets/).

---

## 8. Official Pages-to-Workers migration guide, in order

Page: https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/ (the tool gave no date). There is also a shorter page at https://developers.cloudflare.com/pages/migrate-to-workers/ with the description "Migrate your Cloudflare Pages project to Cloudflare Workers with static assets." The guide also has an AI prompt file at https://developers.cloudflare.com/workers/prompts/pages-to-workers.txt (not opened).

Intro points: static asset requests are free on both; Pages Functions are billed at Workers rates; Workers adds Durable Objects, Workflows, Containers, Cron Triggers, Observability.

1. Deployments. Each Worker version has its own assets. During gradual deployments, HTML and assets can hit different versions (version skew). Review https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/ first. Cache retention is separate. The Pages cache-retention text does not tell you how long Workers keeps assets.
2. Frameworks. Swap Pages adapters for Workers ones. `wrangler setup` can install the adapter and generate `wrangler.jsonc`, but it refuses to run if `pages_build_output_dir` is set, and a `functions/` folder marks the project as Pages. Save the Pages config for rollback and move it out first.
3. Project config. Create `wrangler.jsonc` (or `.json`, `.toml`) in the root. Required: `name` (can match the Pages project name if it follows Workers naming rules) and `compatibility_date` (same date as Pages Functions if you used them, otherwise today's).
4. Build output. Map `pages_build_output_dir` to `assets.directory`:
```jsonc
"assets": { "directory": "./dist/client/" }
```
   Remove `"binding": "ASSETS"` if there is no Worker script (it is only valid with `main`).
5. Serving behaviour. Pages guessed SPA or 404 mode from `index.html`/`404.html`. Workers needs `"not_found_handling": "single-page-application"` or `"404-page"`.
6. Ignoring files. Add `.assetsignore` for `node_modules`, `.DS_Store`, `.git` and similar.
7. Full-stack frameworks. Mapping listed in item 7 above.
8. `_worker.js` (advanced mode). Move it out of the asset directory, or ignore it with `.assetsignore`. Set `main` and `upload_source_maps: true`. If it calls `env.ASSETS.fetch()`:
```jsonc
"main": "./dist/client/_worker.js",
"assets": { "directory": "./dist/client/", "binding": "ASSETS" }
```
9. `functions/` folder. Compile to one script: `npx wrangler pages functions build --outdir=./dist/worker/`. The standalone build does not read Workers config, so pass `--compatibility-date` and `--compatibility-flags` from the Pages project. Set `main` to the compiled script, configure the `ASSETS` binding. You can keep using this command but the guide recommends a framework for file-based routing and names HonoX.
10. `_routes.json` and middleware. Pages ran Functions first. Workers serves a matching asset first. Use `assets.run_worker_first: true`, or an array (positive patterns run the Worker first, `!` patterns go straight to assets). Caveats: in `_routes.json`, `/api/*` also matches `/api`; in `run_worker_first` it does not, so list `/api` separately. An array does not limit Worker invocations to the listed paths, so reapply your include/exclude rules in code and return `env.ASSETS.fetch(request)` for out-of-scope requests. Remove `_routes.json` from the asset folder or add `/_routes.json` to `.assetsignore`.
11. Starting from scratch: use `WorkerEntrypoint` from `cloudflare:workers`.
12. Translating Functions, middleware, Plugins: mapping in item 4 above.
13. Assets binding: Pages gave `ASSETS` automatically. Workers requires it in config; the name is yours.
14. Runtime. Carry over `compatibility_flags` and placement:
```jsonc
"compatibility_flags": ["nodejs_compat"],
"placement": { "mode": "smart" }
```
15. Variables, secrets, bindings. Define in Wrangler config; upload secrets with Wrangler or the dashboard; `.dev.vars` locally. Workers does not share the same runtime and build-time variables as Pages. Set build variables in Workers Builds separately.
16. Wrangler commands. `wrangler pages dev` to `wrangler dev`; `wrangler pages deploy` to `wrangler deploy`. Local port changes from 8788 (Pages) to 8787 (Workers); use `--port`.
17. Builds (CI/CD). Connect the repo to Workers Builds, then disable automatic deployments on the Pages project. Variable mapping in item 5. Deploy Hooks, watch paths, monorepos, build caching all have Workers Builds equivalents. Custom branch aliases become custom-domain Preview URLs.
18. Preview environments. Add `"preview_urls": true` and an empty `"previews": {}` block, enable preview builds in Workers Builds. Existing Workers Builds projects on the old preview model need a one-time switch to Worker Previews. Optionally protect Preview URLs with Cloudflare Access. New Workers Builds projects use `wrangler preview` by default; existing ones may need the Preview command changed to `npx wrangler preview`.
19. Headers and redirects: work natively. Keep in the asset directory.
20. Caching. Workers caches assets automatically. Pages zone Cache Rules could cache Functions responses. On Workers your Worker runs before the zone cache, so Cache Rules do not cache Worker-generated responses. Enable Workers Cache (`"cache": { "enabled": true }`) and set `Cache-Control`. Cache Rules still apply to `fetch()` subrequests.
21. pages.dev vs workers.dev. Instead of `pages.dev`, use a `workers.dev` subdomain. Opt in with `"workers_dev": true`. (The guide gives no redirect from the old `pages.dev` URL. What happens to the `pages.dev` URL after you delete the project is NOT VERIFIED.)
22. Custom domains.
    - Like Pages, a Worker custom domain needs Cloudflare-managed nameservers. Pages supports domains not on Cloudflare; Workers does not.
    - The dashboard cannot add a Custom Domain to a hostname with an existing CNAME (including a Pages custom domain). Wrangler can replace the record. Review the DNS change first.
    - Low-disruption plan: (1) deploy and verify on `*.workers.dev` or a Preview URL, record DNS and Pages domain settings for rollback; (2) optional temporary Worker Route such as `example.com/*` while Pages stays active; (3) for dashboard cutover, delete the Pages CNAME, then remove the custom domain from Pages (expect a possible interruption); (4) add the Custom Domain to the Worker, remove any temporary Route, verify. Keep the Pages project until verified. To roll back, remove the Worker Custom Domain and restore the recorded settings.
23. Rollout. After validation, delete the Pages project in the dashboard or with `npx wrangler pages project delete`.
24. Optional AI-assisted migration: prompt file above, or the docs MCP server `https://docs.mcp.cloudflare.com/mcp`.

Preview URL differences (summary from items 5 and 18): Pages gives `<hash>.<project>.pages.dev` and `<branch>.<project>.pages.dev`. Workers Previews give `<preview-name>-<worker-name>.<subdomain>.workers.dev` and a deployment URL. Each Preview has its own variables, secrets and bindings (https://developers.cloudflare.com/workers/previews/). Routes and Cron Triggers target production; Queue consumers cannot target a Preview; KV, D1, R2 are isolated only if you bind separate resources.

---

## 9. Local development

- Workers, current: `npx wrangler dev`. Default port 8787. Local `workerd` by default; `--remote` runs in a Cloudflare preview environment. (https://developers.cloudflare.com/workers/wrangler/commands/workers/, 2026-11-30)
- Workers with Vite: `npx vite dev` using the Cloudflare Vite plugin. (https://developers.cloudflare.com/workers/development-testing/, 2026-12-16). Remote bindings (`remote: true` on a binding) work in Wrangler, the Vite plugin and `@cloudflare/vitest-plugin`.
- Pages: `wrangler pages dev`. Default port 8788 per the migration guide. The Wrangler Pages commands page (https://developers.cloudflare.com/workers/wrangler/commands/pages/, 2026-11-30) does not state a port. It marks the `[COMMAND]` argument of `pages dev` as deprecated and says "Cloudflare recommends Workers" for new projects.
- New `cf` CLI: `cf dev` starts a server (default http://localhost:5173/ per search result, not opened). The docs say not to use `cf init`, `cf dev`, `cf build` or `cf deploy` in a project that has a Wrangler config; use `cf migrate` (search-result snippet; the changelog page below confirms `cf migrate`). https://developers.cloudflare.com/changelog/post/2026-11-17-release-candidate/ calls `cf` "the successor to Wrangler" (as summarised) and release candidate `1.0.0-rc.1`, in beta since late September. This looks like a big change. Re-verify with the raw page before writing about it.

---

## 10. Beta, deprecated, legacy

- Pages: no page I opened uses the words "deprecated" or "legacy" for Pages itself. The Pages home (https://developers.cloudflare.com/pages/, dateModified 2026-11-28) says: "For new static sites and full-stack applications, start with Cloudflare Workers." It points existing users to the migration guide. The Pages framework guides, direct upload page and Functions overview carry the same recommendation.
- `wrangler pages dev [COMMAND]` argument: marked "[deprecated]".
- `@cloudflare/next-on-pages` is replaced by vinext or OpenNext (migration guide). Pages Plugins need a workaround on Workers.
- `cf` CLI: beta since late September 2026; 1.0.0-rc.1 on 17 Nov 2026 (changelog above). Described as the successor to Wrangler.
- Vite plugin: a "v2-beta" migration guide is linked from the plugin overview; not opened (404 on my guess at the URL). Status NOT VERIFIED.
- Preview URLs on Workers were renamed "Version URLs" (https://developers.cloudflare.com/workers/configuration/previews/: "previously called preview URLs"). Workers "Previews" (branch/PR isolated environments, `wrangler preview`, needs Wrangler 4.135.0 or later) are a separate newer feature. No beta label found.
- Workers Builds, build caching, Workers Logs: no beta label on the pages I read.
- `wrangler pages download config` is marked Experimental.
- Pages build system versions: Pages config and monorepo features require "V2 or V3". No deprecation date for V1 found. NOT VERIFIED.

---

## Not verified

- Raw page text. Pages were read through a summarising fetch tool. Quotes must be re-checked before being printed in quotation marks.
- Whether `_headers` rule ordering differs between Pages ("file order") and Workers ("UTF-8 byte order of patterns"). Pages and Workers pages say different things.
- Whether Workers `_redirects` lacks query-parameter matching, domain-level redirects and country/language/cookie rules (the Pages page lists these as unsupported; the Workers page, as returned, was silent).
- Nuxt preset name: Workers Nuxt guide says `cloudflare`; migration guide says `cloudflare_module`.
- Full text of the Wrangler configuration page (last 23,173 characters were not read). Any `assets` option that appears only after that point is missing.
- A plain-HTML-folder minimal config as its own official example. I used the Astro static example.
- Workers-specific guides for Hugo, Jekyll, Eleventy, MkDocs, VitePress, Zola. None found in the Workers index.
- Last-updated dates for several pages (the tool gave none): Wrangler configuration, Workers Git integration, Pages migrate-to-workers, migration guide, Pages rollbacks, Workers Logs vs Pages.
- What happens to the old `pages.dev` URL after migration or deletion.
- Branch controls and skip-build commit-message terms on both products.
- Whether Workers Builds, build caching, Workers Logs, Workers Previews and Vite plugin v2 are beta (pages are silent).
- Vite plugin v2 contents (the guessed URL returned 404).
- Exact Vite version requirement for the plugin.
- `cf` CLI details (only a search-result list and one changelog page were read). Not opened: https://developers.cloudflare.com/cf/get-started/first-worker/, https://blog.cloudflare.com/cloudflare-cf-cli-launch, https://developers.cloudflare.com/changelog/post/2026-09-28-cloudflare-cf-cli-beta/.
- Contents of the not-opened framework guides (Vue, TanStack Start, Docusaurus, Gatsby, Qwik, Solid, Angular, Analog, Waku, Hono, Remix 3).
- Blog posts and GitHub repos (workers-sdk) were not opened; all claims come from developers.cloudflare.com.
- Limits that appear only in other research files (pricing) were not checked here.

## Sources

All opened 21 December 2026 on developers.cloudflare.com.
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/static-assets/get-started/
- https://developers.cloudflare.com/workers/static-assets/routing/
- https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/
- https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- https://developers.cloudflare.com/workers/static-assets/routing/worker-script/
- https://developers.cloudflare.com/workers/static-assets/routing/full-stack-application/
- https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
- https://developers.cloudflare.com/workers/static-assets/binding/
- https://developers.cloudflare.com/workers/static-assets/headers/
- https://developers.cloudflare.com/workers/static-assets/redirects/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/static-assets/compatibility-matrix/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/
- https://developers.cloudflare.com/workers/wrangler/configuration/
- https://developers.cloudflare.com/workers/wrangler/commands/
- https://developers.cloudflare.com/workers/wrangler/commands/workers/
- https://developers.cloudflare.com/workers/wrangler/commands/pages/
- https://developers.cloudflare.com/workers/wrangler/commands/general/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/development-testing/
- https://developers.cloudflare.com/workers/observability/logs/workers-logs/
- https://developers.cloudflare.com/workers/previews/
- https://developers.cloudflare.com/workers/configuration/previews/
- https://developers.cloudflare.com/workers/configuration/versions-and-deployments/gradual-deployments/
- https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/
- https://developers.cloudflare.com/workers/ci-cd/builds/
- https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/
- https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/
- https://developers.cloudflare.com/workers/ci-cd/builds/build-caching/
- https://developers.cloudflare.com/workers/ci-cd/builds/advanced-setups/
- https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/
- https://developers.cloudflare.com/workers/vite-plugin/
- https://developers.cloudflare.com/workers/vite-plugin/get-started/
- https://developers.cloudflare.com/workers/vite-plugin/reference/static-assets/
- https://developers.cloudflare.com/workers/framework-guides/
- https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/sveltekit/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/nuxt/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/react-router/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/react/
- https://developers.cloudflare.com/pages/
- https://developers.cloudflare.com/pages/migrate-to-workers/
- https://developers.cloudflare.com/pages/framework-guides/
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- https://developers.cloudflare.com/pages/get-started/direct-upload/
- https://developers.cloudflare.com/pages/functions/
- https://developers.cloudflare.com/pages/functions/routing/
- https://developers.cloudflare.com/pages/functions/advanced-mode/
- https://developers.cloudflare.com/pages/functions/wrangler-configuration/
- https://developers.cloudflare.com/pages/configuration/git-integration/
- https://developers.cloudflare.com/pages/configuration/preview-deployments/
- https://developers.cloudflare.com/pages/configuration/rollbacks/
- https://developers.cloudflare.com/pages/configuration/build-caching/
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/monorepos/
- https://developers.cloudflare.com/pages/configuration/headers/
- https://developers.cloudflare.com/pages/configuration/redirects/
- https://developers.cloudflare.com/pages/configuration/serving-pages/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/changelog/post/2026-11-17-release-candidate/
- Search only (not opened): https://developers.cloudflare.com/cf/get-started/first-worker/ and related `cf` CLI pages.
