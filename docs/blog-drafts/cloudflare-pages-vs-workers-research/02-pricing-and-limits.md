Checked: 21 December 2026

Summary
- Static asset requests are free and unlimited on both Workers and Pages, on Free and Paid.
- Workers Paid is $5/month minimum, 10M requests and 30M CPU ms included. Free is 100,000 requests/day, 10 ms CPU.
- Static file limits match: 20,000 files on Free, 100,000 on Paid, 25 MiB per file (both products).
- Builds differ: Pages Free = 500 builds/month; Workers Builds Free = 3,000 build minutes/month. Both time out at 20 minutes.
- No egress/bandwidth fee is stated for Workers. The Pages pages checked say nothing on bandwidth. Page dates below come from page metadata (`dateModified`), not a visible line.

Method note: pages were fetched through a fetch tool that summarises the page. Quotes below are as returned. Treat them as lightly processed, and re-check the exact wording before putting any quote in the published post.

## 1. Workers pricing
Source: https://developers.cloudflare.com/workers/platform/pricing/ (updated 2026-12-21)
- Paid price: "minimum charge of $5 USD per month for an account."
- Free price: the page gives no "$0" line. It says Free is the default plan. NOT VERIFIED as a printed "$0".
- Free requests: "100,000 per day".
- Paid requests: "10 million included per month". Extra: "+$0.30 per additional million."
- Free CPU: "10 milliseconds of CPU time per invocation."
- Paid CPU: "30 million CPU milliseconds included per month." Extra: "+$0.02 per additional million CPU milliseconds."
- Paid max CPU per invocation: "Max of 5 minutes of CPU time per invocation" (default 30 seconds).
- Duration: "No charge or limit for duration." (Standard model)
- Free daily limits for other products (same page): KV 100,000 reads/day, 1,000 writes/day; D1 5 million rows read/day, 100,000 rows written/day; Workflows 3,000 steps/day; Hyperdrive 100,000 queries/day.
- Limits page (https://developers.cloudflare.com/workers/platform/limits/, updated 2026-12-17): Free "100,000/day", resets at midnight UTC. Paid: "No limit" on requests. CPU Free "10 ms", Paid "5 min (default: 30 seconds)".
- When the Free request limit is hit: the limits page names "Error 1027". You choose fail open (request bypasses the Worker, as if none were set) or fail closed (a 1027 error page). Fail closed is recommended for security-critical Workers.
- Other limits (limits page): subrequests Free 50, Paid 10,000 (up to 10M); Workers per account Free 100, Paid 500; routes 1,000 per zone; Worker size 64 MiB uncompressed, "no compressed size limit".

## 2. Workers static assets
Source: https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ (metadata 2026-11-12)
- Billing: "Requests to static assets are free and unlimited." Same line on the pricing page.
- Worker invocation: with `run_worker_first`, requests that match the patterns "always invoke your Worker script" and are billed under Workers pricing. Negative patterns (starting `!/`) serve assets without invoking the Worker.
- Free users who exceed limits get "429 (Too Many Requests)" on those Worker-invoked requests (page text as returned).
- Not stated on that page: file count and file size. They are on the limits page:
  - Files per Worker version: Free "20,000", Paid "100,000".
  - Max single file: "25 MiB" on both plans.
- NOT VERIFIED: the exact rule for a site with a Worker script but without `run_worker_first` (whether a request that matches an asset is free and skips the Worker). The page extract only covered `run_worker_first`. Re-read the "Routing" page before writing this.

## 3. Pages pricing and limits
Source: https://developers.cloudflare.com/pages/platform/limits/ (metadata 2026-11-28)
- Builds per month: Free 500, Pro 5,000, Business 20,000.
- Concurrent builds: Free "1 build at a time", Pro 5, Business 20 (per account).
- Build timeout: 20 minutes.
- Files per site: Free 20,000. Paid plans 100,000, and that needs `PAGES_WRANGLER_MAJOR_VERSION=4`.
- Max file: "The maximum file size for a single Cloudflare Pages site asset is 25 MiB."
- Projects: "Cloudflare Pages has a limit of 100 projects per account." Not routinely raised.
- Custom domains per project: Free 100, Pro 250, Business 500, Enterprise 500.
- Preview deployments: kept 30 days; older ones deleted unless among the project's 100 most recent deployments. No count cap on previews was found.
- `_headers`: 100 rules. `_redirects`: 2,000 static + 100 dynamic.
- "Pages paid plans" here means the Cloudflare account plan (Pro, Business, Enterprise). A separate Pages price list was not found. NOT VERIFIED: Pro/Business monthly prices (cloudflare.com/plans not opened).
Pages Functions billing: https://developers.cloudflare.com/pages/functions/pricing/ (metadata 2026-12-03)
- "Requests to your Functions are billed as Cloudflare Workers requests."
- "requests to static assets are free and unlimited" (Free and Paid).
- Free daily limit is shared with Workers: example of 50,000 Functions + 50,000 Workers requests against the 100,000/day. Behaviour on exceeding: not stated on that page (see Workers 1027 above).

## 4. Workers Builds
Source: https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/ (updated 2026-10-28)
- Included minutes: Free "3,000 per month", Paid "6,000 per month".
- Extra: "+$0.005 per minute".
- Concurrent builds: 1 on Free, 6 on Paid.
- Timeout: 20 minutes on both.
Comparison with Pages: Pages counts builds (500/month Free), Workers Builds counts minutes (3,000/month Free). A 1-minute build uses 1 of 500 on Pages but 1 of 3,000 minutes on Workers. Concurrency: Pages Free 1, Pro 5; Workers Builds Free 1, Paid 6. Same 20-minute timeout.
Migration page (https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/, 2026-11-30): Branch Deploy Controls partial on Workers; no `CF_PAGES_URL` equivalent in Workers Builds.

## 5. Bandwidth / egress
- Workers: "There are no additional charges for data transfer (egress) or throughput (bandwidth)." (pricing page)
- Pages: the Pages limits and Functions pricing pages make no bandwidth statement. NOT VERIFIED as a printed rule. Static requests are "free and unlimited".
- Response body: "Cloudflare does not enforce response body size limits." CDN cache limit 512 MB for Free, Pro, Business (limits page).

## 6. Custom domains, previews, subdomains
- Workers custom domains: limits page "100" per zone; more: use a wildcard route. Needs an active Cloudflare zone; no extra certificate subscription (https://developers.cloudflare.com/workers/configuration/routing/custom-domains/, 2026-12-21). Cost not stated.
- Workers does not support domains whose nameservers are not on Cloudflare; Pages does (migration page). Important for the post.
- workers.dev (https://developers.cloudflare.com/workers/configuration/routing/workers-dev/, metadata 2026-11-06): one account subdomain; name max 63 characters; "intended for personal or hobby projects". Browser Integrity Check cannot be turned off for workers.dev hostnames. No price stated.
- Workers Version URLs / previews (https://developers.cloudflare.com/workers/configuration/previews/, 2026-12-16): "Only the 1000 most recently deployed aliases are retained." Cost not stated. Previews on Workers must be switched on in config.
- Pages previews (https://developers.cloudflare.com/pages/platform/preview-deployments/, 2026-11-30): automatic; `<hash>.<project>.pages.dev` and `<branch>.<project>.pages.dev`. Cost not stated.
- Pages known issues (2026-12-17) does not say Pages is deprecated. It suggests "serve your site with Workers static assets" for Browser Integrity Check control. The migration page does not say Cloudflare recommends Workers for new projects.

## 7. Differences that matter
(a) Small static site: no price difference. Both free, static requests unlimited, same 25 MiB file cap. Pages: 500 builds/month vs Workers Builds 3,000 minutes. Workers needs Cloudflare nameservers for custom domains.
(b) Tens of thousands of pages: both stop at 20,000 files on Free. Over that, both need a paid plan for 100,000. On Pages the paid limit is tied to the account plan (Pro etc.) and a Wrangler 4 setting. On Workers it is the Workers Paid plan ($5). NOT VERIFIED: whether Workers Paid ($5) alone raises the cap for a site, or whether a Pages site on a Pro plan costs more. Interpretation: Workers is likely the cheaper route past 20,000 files. Confirm before stating.
(c) Full-stack app: both bill dynamic requests as Workers requests. Free 100,000/day shared; Paid 10M/month then $0.30 per million. Workers has the wider feature set (migration page: "a broader set of features"), 64 MiB Worker size, higher Paid subrequests.

## 8. Summary table
| Limit | Workers Free | Workers Paid | Pages Free | Pages paid plans |
|---|---|---|---|---|
| Monthly price | not printed ($0 default) [pricing] | $5 minimum [pricing] | not printed [limits] | Pro/Business prices NOT VERIFIED |
| Requests | 100,000/day [pricing] | 10M/month, then +$0.30/M [pricing] | Functions use Workers quota [pages-pricing] | same as Workers Paid [pages-pricing] |
| Static asset requests | free, unlimited [pricing] | free, unlimited [pricing] | free, unlimited [pages-pricing] | free, unlimited [pages-pricing] |
| CPU time | 10 ms [pricing] | 30M ms incl, +$0.02/M; max 5 min [pricing] | as Workers [pages-pricing] | as Workers Paid |
| Files per site | 20,000 [limits] | 100,000 [limits] | 20,000 [pages-limits] | 100,000 [pages-limits] |
| Max file | 25 MiB [limits] | 25 MiB [limits] | 25 MiB [pages-limits] | 25 MiB [pages-limits] |
| Builds | 3,000 min/month [builds] | 6,000 min/month, +$0.005/min [builds] | 500/month [pages-limits] | Pro 5,000; Business 20,000 [pages-limits] |
| Concurrent builds | 1 [builds] | 6 [builds] | 1 [pages-limits] | Pro 5; Business 20 [pages-limits] |
| Build timeout | 20 min [builds] | 20 min [builds] | 20 min [pages-limits] | 20 min [pages-limits] |
| Projects / Workers | 100 Workers [limits] | 500 Workers [limits] | 100 projects [pages-limits] | 100 projects [pages-limits] |
| Custom domains | 100 per zone [limits] | 100 per zone [limits] | 100 per project [pages-limits] | Pro 250; Business 500 [pages-limits] |
| Egress / bandwidth | no charge stated [pricing] | no charge [pricing] | NOT VERIFIED | NOT VERIFIED |
| Preview deployments | version URLs, 1000 aliases kept [previews] | same | kept 30 days / 100 recent [pages-limits] | same |
| Free limit hit | Error 1027, fail open/closed [limits] | n/a | as Workers | n/a |

Keys: pricing = https://developers.cloudflare.com/workers/platform/pricing/ ; limits = https://developers.cloudflare.com/workers/platform/limits/ ; builds = https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/ ; pages-limits = https://developers.cloudflare.com/pages/platform/limits/ ; pages-pricing = https://developers.cloudflare.com/pages/functions/pricing/ ; previews = https://developers.cloudflare.com/workers/configuration/previews/

## Not verified
- A printed "$0" for Workers Free.
- Pro/Business monthly prices (cloudflare.com/plans not opened) and whether Pages has its own paid tier.
- Any bandwidth statement for Pages.
- Exact Workers asset-vs-Worker routing rule when `run_worker_first` is off.
- Whether Workers Paid alone lifts the 100,000-file cap for a static site.
- Cost of Workers preview URLs, workers.dev and Pages previews (no price on those pages).
- Exact quotes: fetched through a summarising tool, so re-check wording before quoting.
- Pages Free exceed-limit behaviour.

## Sources
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/functions/pricing/
- https://developers.cloudflare.com/pages/platform/preview-deployments/
- https://developers.cloudflare.com/pages/platform/known-issues/
- https://developers.cloudflare.com/workers/configuration/previews/
- https://developers.cloudflare.com/workers/configuration/routing/workers-dev/
- https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/
