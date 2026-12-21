Checked: 21 December 2026

# Cloudflare Pages vs Workers: competing pages and real questions

Summary:
1. Almost every third-party page from 2026 says the same thing: new projects go on Workers (static assets), existing Pages sites can stay.
2. Pages from 2025 are split. Some say "Pages was deprecated in April 2025". Others say it was not. A Cloudflare engineer on Hacker News said "not deprecated" (Oct 2025, Apr 2026, Oct 2026).
3. The questions people really ask: "is Pages dead?" (5 items), "what breaks when I migrate?" (4), "why Workers for a plain static site?" (3), "can I use a domain that is not on Cloudflare?" (3 askers).
4. Biggest gaps in existing pages: a plain-language static-site answer with a decision table, external-DNS domains, what breaks after migrating (`_headers`, `_redirects`, `ASSETS`), and current prices with dates.
5. Reddit, Stack Overflow, GitHub Discussions and community.cloudflare.com could not be opened. See "Not verified".

How I worked: I opened each page with a fetch tool that returns a summary of the page, not raw HTML. So word counts are estimates, and numbers are what that summary reported. Search-result snippets are labelled "snippet only". I add no Cloudflare facts of my own.

---

## 1. Search results (what came back)

The search tool shows no dates for most results. Dates are given only where a page I opened showed one. The search engine is US-only and returned no "People also ask" box.

Across all 8 queries the same set kept returning. Cloudflare's own pages dominate the top. The third-party pages that returned most often: flaviocopes.com, Render, dev.to (Rick Cogley), mecanik.dev, vibecodingwithfred.com.

### 1.1 "cloudflare pages vs workers"
1. Workers vs. Pages (compatibility matrix) - developers.cloudflare.com/workers/static-assets/compatibility-matrix (Cloudflare)
2. Pages and Workers are converging into one experience - blog.cloudflare.com (Cloudflare; Hacker News shows a May 2023 post)
3. migrate from pages - developers.cloudflare.com/workers/static-assets/migrate-from-pages/ (Cloudflare)
4. Cloudflare Pages vs Workers: which should you choose? - https://flaviocopes.com/cloudflare-pages-vs-workers/ (updated Nov 4, 2026)
5. cloudflare pages vs cloudflare workers - gartner.com/reviews/... (Gartner Peer Insights compare page; not opened)
6. Render static sites vs Cloudflare Pages - https://render.com/articles/render-static-sites-vs-cloudflare-pages (2026-12-02)
7. Cloudflare Pages vs Workers in 2026: Migration Guide - https://dev.to/rickcogley/cloudflare-pages-vs-workers-in-2026-migration-guide-ka7 (22 Mar 2026)
8. What's the difference between Cloudflare Pages and Workers Frameworks? - answeroverflow.com/m/1334178047049470095 (title only; page gave HTTP 429)
9. Cloudflare workers vs pages - answeroverflow.com/m/1216123346861686825 (title only; HTTP 429)
10. Zenn (Japanese): https://zenn.dev/kg_lens/articles/c4d292166a8c4c (17 Apr 2025)
11. Your frontend, backend, and database - now in one Cloudflare Worker - blog.cloudflare.com/full-stack-development-on-cloudflare-workers/ (Cloudflare)

### 1.2 "cloudflare workers vs pages"
Same set as 1.1, plus:
- Lucky Media: GitHub Pages vs Cloudflare Workers - https://www.luckymedia.dev/compare/github-pages-vs-cloudflare-workers (reviewed Apr 2026)
- Pages docs: "migrating from workers" - developers.cloudflare.com/pages/migrations/migrating-from-workers/ (Cloudflare)

### 1.3 "cloudflare pages vs workers static site"
Same core set, plus:
- Your Guide to Cloudflare Pages - medium.com/@vizy.dev/your-guide-to-cloudflare-pages-73fceca08a00 (Medium; not opened, no date seen)
- Workers Sites page (developers.cloudflare.com/workers/configuration/sites/) (Cloudflare)

### 1.4 "should I use cloudflare pages or workers"
Same core set, plus:
- Cloudflare Pages vs Workers - Which to Use in 2026 - https://mecanik.dev/en/posts/cloudflare-pages-vs-workers-which-to-use-in-2026/ (28 Jun 2026)
- Answer Overflow: "Workers for new Pages projects?" - answeroverflow.com/m/1374229993999171664 (title only; HTTP 429)

### 1.5 "migrate cloudflare pages to workers"
- Cloudflare migrate-from-pages guide; Cloudflare prompt file "pages to workers" (developers.cloudflare.com/workers/prompts/pages-to-workers.txt); "migrating from workers" (the reverse direction); "github pages to workers"; the Cloudflare full-stack blog post.
- Third party: the dev.to Cogley guide only.

### 1.6 "is cloudflare pages deprecated"
- dev.to Cogley guide (top).
- Cloudflare Pages changelog (developers.cloudflare.com/pages/platform/changelog/) and Pages known issues.
- Cloudflare product page for Pages (cloudflare.com/ru-ru/developer-platform/products/pages/).
- https://vibecodingwithfred.com/blog/pages-to-workers-migration/ (25 Oct 2025) and https://vibecodingwithfred.com/blog/cloudflare-workers-deployment/ (19 Oct 2025).
- https://bejamas.com/hub/hosting/cloudflare-pages (undated, says "2026").
- GitHub: cloudflare pages-action mirror on gitee.com (snippet only: marked deprecated in favour of wrangler-action).

### 1.7 "cloudflare workers static assets"
Almost all Cloudflare docs (static assets overview, direct upload, routing, Workers Sites, Workers for Platforms static assets changelog dated 2025-01-31 in the URL). No third-party page in the top 16.

### 1.8 "cloudflare pages vs workers pricing"
- Cloudflare Pages Functions pricing, Workers pricing, plans page, Cloudflare blog "workers-pricing-scale-to-zero".
- Third party: https://www.activepieces.com/blog/cloudflare-workers-pricing-2026-free-vs-paid-plans (9 Nov 2026) and https://www.morphllm.com/comparisons/cloudflare-pages-vs-workers (titled "Cloudflare Workers vs Vercel (2026)..."; could not be opened, HTTP 429; title and URL only).
- Note: the morphllm URL says "pages-vs-workers" but the title is about Workers vs Vercel. Possible mismatch with the user's intent.

Observation: for the pricing query, no third-party page that specifically compares Pages and Workers prices came up. Only Cloudflare docs and one Workers-only price guide.

---

## 2. Articles opened (not on cloudflare.com)

I opened 10 pages fully enough to record. Two more could not be opened (morphllm, engineered.at body). The Cloudflare-only pages are covered by other research files.

### 2.1 Flavio Copes - "Cloudflare Pages vs Workers: which should you choose?"
- URL: https://flaviocopes.com/cloudflare-pages-vs-workers/
- Author/site: Flavio Copes (personal dev blog). Date: "Updated Nov 4, 2026" (no first publish date).
- Length: about 3,300 words (estimate).
- Headings: What Pages and Workers do; A decision chart for your project; Static sites on Workers don't need server code; What happens when a request arrives?; A browser app can still use static hosting; When Workers makes a bigger difference; Databases and authentication; Which should you use with Astro or another framework?; Git deployments, previews, and debugging; How the costs compare; Should you migrate an existing Pages site?; What I would choose.
- Verdict: Workers for new projects (static, app or database). Leave working Pages sites alone unless migration solves a real problem. The author keeps his own blog on Pages.
- Numbers stated (as of 4 Nov 2026): Workers Paid from $5 per account per month; free pool of 100,000 dynamic requests per day with 10 ms CPU, shared with Pages Functions; Pages Free 500 builds per month; Workers Builds Free 3,000 build minutes per month; static asset requests free and unlimited on both unless Workers Caching is on.
- Unusual point: a security warning that a check in your Worker only protects requests that reach the Worker (assets can be served before it runs).
- Possibly stale: all prices and limits; `run_worker_first`, `_routes.json`, `not_found_handling` behaviour.
- Visuals: a "decision chart" is named in a heading; I could not confirm its format.

### 2.2 Render - "Render static sites vs Cloudflare Pages"
- URL: https://render.com/articles/render-static-sites-vs-cloudflare-pages
- Site: render.com (vendor, competitor to Cloudflare). No author. Page metadata date 2026-12-02.
- Length: about 1,800 words.
- Headings: Render static sites vs Cloudflare Pages; Pages vs Workers static assets: what Cloudflare recommends now; Builds, file limits, and preview deployments; Custom domains, headers and redirects; Bandwidth and cost for static-only sites; When a backend on Render pairs with your static site; Choosing your static host; Frequently asked questions (7).
- Verdict: Render if the static site comes with a backend. Cloudflare Workers static assets for static-only, high-traffic sites (free, unlimited static requests).
- Numbers (no dates per figure): Pages builds 500 (Free) / 5,000 (Pro) / 20,000 (Business) per month; Workers Builds 3,000 min (Free) / 6,000 (paid), then $0.005/min; build timeout 20 minutes on Pages and Workers; file count 20,000 (Free) / 100,000 (paid), Workers needs Wrangler 4.34.0 or later; 25 MiB per file; Pages custom domains 100/250/500 per project; Workers previews need Wrangler 4.135.0 or later; deployments kept 30 days, 100 most recent.
- Visuals: no images; 3 tables (limits; domains/headers/redirects; "your situation / choose" decision table).
- Note: competitor-written, framing favours Render.

### 2.3 Rick Cogley - "Cloudflare Pages vs Workers in 2026: Migration Guide"
- URL: https://dev.to/rickcogley/cloudflare-pages-vs-workers-in-2026-migration-guide-ka7
- Author: Rick Cogley (CEO of eSolia, Tokyo). Date: 22 Mar 2026, edited 26 Mar 2026. Cross-posted from cogley.jp.
- Length: about 6,000 words (estimate). The longest and most detailed page found.
- Headings: Is Cloudflare sunsetting Pages?; What these features mean in practice (Durable Objects, Cron, Queues, Email Workers, etc.); Architecture Overview; Pre-Migration Assessment; Core Migration Steps; Framework-Specific Guidance (SvelteKit, Lume/11ty, Gatsby, Pages Functions); Domain Migration: The Tricky Part; Advanced Features; CI/CD Setup; Troubleshooting; Post-Migration Checklist; Where Things Stand (March 2026).
- Verdict: Pages is not being shut down, it is being folded into Workers. Skip Pages for new projects; migrate old ones on your own schedule. Status stated for March 2026: "no forced migration deadline".
- Numbers (March 2026): 10 MB compressed Worker bundle limit; Pages static redirect limit 2,000; domain switch downtime about 2 to 5 seconds; dashboard deletion trouble above 500 deployments; local dev port 8788 (Pages) vs 8787 (Workers). Author moved 8 SvelteKit sites in one day.
- Gotchas listed: Workers custom domains need Cloudflare-managed nameservers; a domain on Pages cannot be added to Workers until removed from Pages; CNAME to workers.dev gives 522; secrets do not carry over; `.assetsignore` needed (Pages skipped `node_modules`, `.git`, `.DS_Store`); `fs`/`child_process` have no Workers equivalent; SvelteKit output path differs; GitHub Actions minutes burned fast; D1 enforces foreign keys; API token error codes 10021 and 10000; some `_redirects` rules need moving.
- Possibly stale: the "full feature parity" claim is the author's view; Vite 8 savings are anecdotal; Pages-era CLI commands.
- Visuals: cover image only; no screenshots. 3 tables (15-row feature matrix, Node API alternatives, 3 preview approaches), about 7 Mermaid diagrams (architecture, migration process, config mapping, domain switchover, CI pipeline, 2 troubleshooting trees), lots of code.

### 2.4 Norbert Boros - "Cloudflare Pages vs Workers - Which to Use in 2026"
- URL: https://mecanik.dev/en/posts/cloudflare-pages-vs-workers-which-to-use-in-2026/
- Author: Norbert E. Boros, mecanik.dev. Date: 28 June 2026, "7 min read".
- Length: about 1,100 words.
- Headings: What Cloudflare Pages Is; What Cloudflare Workers Is; What Changed for Pages vs Workers: Static Assets; Pages vs Workers: Side by Side; When to Choose Pages; When to Choose Workers; Should You Migrate?; Key Takeaways; FAQ (6 questions); Related reading.
- Verdict: Workers with static assets for new full-stack work. Pages "remains a good fit" for pure static git-push sites. No need to migrate without a reason. (This is softer than 2.1 and 2.3.)
- Numbers: none (no prices or limits).
- Issues: no link to a Cloudflare source for the "Workers recommended" claim; a related post is dated 19 Jul 2026, after this page's own date; the table header row looks broken in the source.
- Visuals: hero image, 1 comparison table (7 rows), no code, no charts.

### 2.5 Fred (Vibe Coding With Fred) - "Cloudflare Pages Deprecated 2025: How to Migrate to Workers with Zero-Downtime Domain Switchover"
- URL: https://vibecodingwithfred.com/blog/pages-to-workers-migration/
- Author: "Fred", labelled AI Engineer & Developer Educator. Date: 25 Oct 2025. About 14 min read (about 3,000 to 3,500 words, estimate).
- Headings: Why This Migration Matters; Prerequisites; Part 1 Workers configuration; Part 2 GitHub Actions CI/CD; Part 3 The Domain Switchover; Part 4 Post-Migration Cleanup; Common Issues; Complete Migration Checklist; Appendix: Managing DNS via Cloudflare API.
- Verdict: Move to Workers because "Pages was deprecated". Gives scripts for a switchover with a few seconds' downtime.
- Claim: Cloudflare deprecated Pages in April 2025. The page does not source this. **Contradicts** 2.3 (not deprecated), 2.4 and the Cloudflare engineer on Hacker News (section 3).
- Other inconsistencies recorded in the page: "2 to 5 seconds" vs "less than 5 seconds" downtime; "about 2 hours" vs "20 to 30 minutes"; says CNAME to workers.dev gives 522, but an appendix example does that; uses the older Workers Sites style in code (`[site]` bucket).
- Visuals: logo, author photo, tech icons; no tables; many code blocks.

### 2.6 Fred (Vibe Coding With Fred) - "How to Deploy Your Static Site to Cloudflare Workers in 2025"
- URL: https://vibecodingwithfred.com/blog/cloudflare-workers-deployment/
- Date: 19 Oct 2025, "Last tested: October 2025". About 2,300 words (estimate).
- Headings: Why Cloudflare Killed Pages; Steps 1 to 8 (Wrangler, auth, wrangler.toml, build, deploy, scripts, custom domain, GitHub Actions); Environment Variables; Preview Deployments; Common Issues; Zero-Downtime Migration from Old Pages; What About Workers Functions?; Deployment Checklist.
- Verdict: deploy static sites to Workers. Says "Cloudflare deprecated Pages in April 2025."
- Numbers: Wrangler 3.x, Node 20+, SSL in 1 to 2 minutes. No prices.
- Issues: steps titled "Deploy to Workers" but use `wrangler pages deploy` and `.pages.dev` URLs; function example uses Pages Functions syntax; intro promises a cost section that is not in the page.
- Visuals: no tables, no content images, code blocks only.

### 2.7 Activepieces - "Cloudflare Workers Pricing 2026: Free vs Paid Plans"
- URL: https://www.activepieces.com/blog/cloudflare-workers-pricing-2026-free-vs-paid-plans
- Site: Activepieces (automation vendor; page says it was "fact-checked by an advanced research system"). Date: 9 Nov 2026; prices "as of November 3, 2026". About 3,300 words.
- Does not mention Pages at all.
- Numbers (as of 3 Nov 2026, per the page): Free $0, 100,000 requests/day, 10 ms CPU, 50 subrequests; Paid $5/month with 10M requests and 30M CPU ms; overage $0.30 per million requests, $0.02 per million CPU ms; 1,000 subrequests on Paid. Worked examples: 10M requests = $6.40; 50M = $26.40; 200M = $101.40 (at 10 ms CPU). Free-plan overage error 1027; daily counter resets 00:00 UTC.
- Issues: related card dated 14 Dec 2026, after the page date; R2 and D1 prices without units; several claims without sources.
- Visuals: cover image, calculator image, SVG storage chart, taxi illustration, screenshot; 3 tables (situation to plan; plan comparison; Workers vs Lambda/Vercel/Deno Deploy).

### 2.8 Masaki (Zenn) - "Cloudflare Workers と Pages の違いを徹底比較（2025 年版）"
- URL: https://zenn.dev/kg_lens/articles/c4d292166a8c4c
- Language: Japanese. Date: 17 Apr 2025. About 2,500 to 3,000 characters.
- Headings (11): differences; architecture; deploy and CI/CD; runtime and performance; scalability and limits; pricing; ecosystem; developer experience; use-case guide; roadmap; summary.
- Verdict: a split-roles view (Workers for logic, Pages for sites). Written before the "start with Workers" guidance, so out of date on direction. The page does not discuss the move of static assets into Workers.
- Numbers (Apr 2025): Workers Free 100k requests/day; Paid $5/month, 10M requests, $0.30 per million over; Pages Free 500 builds/month; Workers Builds 3,000 min/month free. Memory limits stated as 512 MB / 1 GB / 5 GB; the fetch summary flagged these as doubtful (a different page, 2.9, says 128 MB). **Disagreement recorded, not judged.**
- Visuals: 8 tables, no inline diagrams.

### 2.9 Lucky Media - "GitHub Pages vs Cloudflare Workers"
- URL: https://www.luckymedia.dev/compare/github-pages-vs-cloudflare-workers
- Author: Lokman Musliu (Lucky Media). "Last reviewed: April 2026". About 2,500 words, mostly one big table.
- Note: this is GitHub Pages, not Cloudflare Pages. It returned for the first two queries. It is not a Pages vs Workers page.
- Scores: Workers 4.1/5, GitHub Pages 2.8/5. Methodology not disclosed.
- Numbers: Workers free 100K requests/day; paid from $5/mo, 10M requests; 128 MB memory and 30 s CPU on paid; "300+ edge locations".
- Issues: sub-millisecond vs sub-10 ms latency both stated; "5 filled dots" on every row.
- Visuals: one large comparison table (about 30 rows, scored 1 to 5).

### 2.10 Bejamas - "Cloudflare Pages in 2026: Why We Deploy to Workers"
- URL: https://bejamas.com/hub/hosting/cloudflare-pages
- Site: Bejamas (agency/hosting hub). No author, no publish date (text says "In 2026"). About 1,200 words.
- Headings: What happened to Cloudflare Pages; What Cloudflare hosting is now; Where Cloudflare fits; Where it doesn't; Moving an existing Pages project; When teams choose it, and when they don't; Pricing, in plain terms; The Bejamas take; At a glance.
- Verdict: start new projects on Workers. Pages "still works", existing projects stay supported, no forced deadline. Not a fit for teams wanting a stakeholder-review workflow (suggests Vercel or Netlify).
- Features said not to carry over: Early Hints, branch-deploy controls, file-based routing of Pages Functions. Says custom domains outside a Cloudflare zone are not supported on Workers.
- Numbers: none exact ("a few dollars per account per month").
- Visuals: one choose/look-elsewhere table with check and cross icons; "At a glance" block.

### 2.11 Not opened
- engineered.at "from pages to workers again revisited" (https://engineered.at/articles/from-pages-to-workers-again-revisited): aggregator page, dated 24 Nov 2025, source is a BryceWray.com post. Body not captured, so no verdict. Tags only: Edge Computing, Migration Strategies, Platform Convergence, Server Side Rendering, Static Site Hosting.
- morphllm.com comparison: HTTP 429. Medium "Your Guide to Cloudflare Pages": not opened. Gartner compare page: not opened (review site, not an article).

### 2.12 Where these pages agree and where they disagree (recorded, not judged)
Agree: new projects go on Workers; static asset requests are free; existing Pages sites keep working (2.1, 2.3, 2.4, 2.10, Render 2.2).
Disagree or differ:
- "Pages deprecated in April 2025" (2.5, 2.6) vs "not deprecated" (2.3, 2.10; HN engineer in section 3).
- Strength of advice: 2.4 says Pages "remains a good fit" for pure static; 2.1 and 2.3 say go Workers for new work, even static.
- Memory limit: 512 MB / 1 GB / 5 GB (2.8) vs 128 MB (2.9).
- CPU time: "5 min per request" (2.8, Apr 2025) vs "30 s on paid" (2.9, Apr 2026).
- Workers custom domains: 2.3 and 2.10 say a domain must be on Cloudflare DNS; the Hacker News thread (section 3) has users saying the same.
- Time to switch: 2.5 gives "2 to 5 seconds" downtime and 2.3 gives the same range; 2.5 also says "zero-downtime" in its title.
- Build minutes: 2.1, 2.2 and 2.8 agree on 500 Pages builds and 3,000 Workers Builds minutes. 2.2 also shows 6,000 for paid.

---

## 3. Real questions from forums and Q&A

### Where I could and could not look
- Hacker News: opened via the Algolia API. Worked.
- GitHub (cloudflare/workers-sdk issues and PRs): opened via the GitHub API. Worked. GitHub "discussions" search returned zero results.
- community.cloudflare.com: **blocked** (HTTP 403) for both the search and tag pages. No forum thread text was read.
- Reddit: **blocked** (the tool refuses reddit.com). Nothing from Reddit.
- Stack Overflow / Stack Exchange API: **blocked** (the tool refuses api.stackexchange.com). Nothing from Stack Overflow.
- Answer Overflow (mirror of the Cloudflare Discord): **HTTP 429** on all 4 attempts. Only titles seen in search results.

### 3.1 Questions I could read (opened)
Dates are UTC. Quotes are under 15 words.

Hacker News
1. "Cloudflare recommends migrating from Pages to Workers" (story, 10 Aug 2025, 6 points, 3 comments) https://news.ycombinator.com/item?id=44853934
 - merek (12:51): "Deployed static sites on Pages because Workers can't use a domain outside Cloudflare; will Workers add this?" (domain registered with AWS, cannot transfer.) Two more users, zjy71055 (13 Aug) and others, have the same concern. No Cloudflare answer in the thread.
 - scottydelta (14:41): moved a project off Workers because there is no region choice (enterprise only), although the Workers stack was praised.
2. "Pages seems to be on the way out, leaving me with Workers Assets..." (15 Oct 2025, in thread 45584281 "Unpacking Cloudflare Workers CPU Performance Benchmarks") https://news.ycombinator.com/item?id=45589265
 - Answer: kentonv (Cloudflare, 14:31): Pages is not deprecated. Workers Assets is a more flexible implementation; auto-migration is planned.
3. "Where do you see that 'pages seems to be on the way out'?" (15 Oct 2025) item 45589319. Answer: sofixa quotes the migration guide, that Workers gets the focus going forward. troyvit says he found no official deprecation notice and cites a community post saying no deprecation before parity.
4. "CF used to encourage Workers over Pages ... Pages' main benefit is keeping a domain from another registrar" (15 Oct 2025) item 45589429. Replies: Workers needed Cloudflare DNS; one user says delegated subdomains were not accepted.
5. csomar (15 Oct 2025, item 45590128): "I didn't find it hard to migrate. Pages are workers." Reply from kelvinjps10: it is hard if you do not use a JavaScript SSG. A further reply says the confusion was about Workers billing and Static Assets.
6. "Cloudflare Pages are deprecated ... for new projects the only option is Workers" - link0ff, 10 Apr 2026, thread "Moving from WordPress to Jekyll" https://news.ycombinator.com/item?id=47715250
 - Answer: kentonv (12:21): you can still create new Pages projects, but the UI de-emphasises them; "We will not break existing sites using Pages." Static sites on Workers are now as easy.
 - Follow-up: link0ff could not find docs for deploying Jekyll from GitHub to Workers.
7. "Why would Workers be preferable to Pages for a static site?" and "don't host purely static sites on Workers, Pages is free and unlimited" (5 Oct 2026, thread "Web Search API", story 49963171). Answers: esseph quotes "We are not sunsetting Pages." weird-eye-issue says Pages is "essentially deprecated" now. judge2020: Workers `assets` can serve static files free and unlimited, docs say start new projects on Workers. kentonv (6 Oct, 03:34): "We will not force users to migrate from old Pages to Pages-in-Workers manually."
8. derefr, 3 Apr 2024 (thread "Python Cloudflare Workers", item 39918910): starting a new Worker is hard; "Edit Code" button hard to find, GitHub deployment undocumented. Old (before the 2025 shift) but the same pain as item 6.
Hacker News: 8 questions/complaints from 7 threads/comments. Note the Algolia story search found only one dedicated HN story about this move (item 1, 6 points). The community discussion lives in comment sections, not stories.

GitHub (cloudflare/workers-sdk), fetched through the API
9. #10023 "AstroJs not working on Workers but used to work on Pages" (19 Jul 2025, closed). Answer by emily-shen (21 Jul 2025): caused by the Astro React plugin using MessageChannel; a workaround linked from Astro issue 12824 fixed it. The reporter confirmed on 22 Jul.
10. #14226 "wrangler 4.98.0 rejects ASSETS binding name in Pages config, breaking @astrojs/cloudflare 13.x builds" (8 Jun 2026, closed 9 Jun 2026). Error text: name "ASSETS" reserved in Pages projects. Closed as completed; fix details not shown in what I read.
11. #11772 "Add custom domain management to wrangler CLI" (30 Dec 2025, closed by reporter 12 Jan 2026). Asks for commands to add and list custom domains for both Pages and Workers, as Vercel and Netlify do. Comment text not read.
12. PR #15193 "Update autoconfig to automatically migrate supported Cloudflare Pages Functions projects to Workers" (14 Aug 2026; closed without merging on 1 Dec 2026). Body says projects with custom routing, advanced mode, environment-specific config, or the project root as asset directory must still be migrated by hand. This is a PR, not a question; it shows that automatic migration was attempted. Whether it landed another way: NOT VERIFIED.
13. #15967 "new Direct Upload deployments return 503 from Pages Functions while previous deployment remains healthy" (30 Sep 2026, closed; 4 comments). Title only, not opened.
14. #5315 "Do not deprecate wrangler's proxy feature, e.g. `wrangler pages dev -- vite`" (20 Mar 2024, closed, 47 comments). Title and count only. Shows users cared about Pages-only CLI features.

### 3.2 Questions seen as titles only ("snippet only")
- Answer Overflow: "What's the difference between Cloudflare Pages and Workers Frameworks?" (1334178047049470095) - snippet only, no date, no answer.
- Answer Overflow: "Cloudflare workers vs pages" (1216123346861686825) - snippet only.
- Answer Overflow: "Workers for new Pages projects?" (1374229993999171664) - snippet only.
- Answer Overflow: "Workers _headers not working" (1431324318066806935) - snippet only; the search summary said the asker's `_headers` rules were ignored and the thread links to two Cloudflare Community threads. Answer not read.
- A snippet in search results quoted an older community or Discord line: "Recommendation for sites is always Pages these days" (undated). Snippet only; proves old advice still ranks.
- Hacker News "Ask HN: European alternative to Vercel/Cloudflare for hosting" (27 Jan 2026, 13 points, 20 comments) - title only, not opened.

### 3.3 Search tool summaries (not pages I opened)
These came from the search tool's own summary and may be unreliable. Use only as pointers:
- Redirects: Workers does not read `_redirects` natively in some setups (summary claimed this; the docs listing also shows a Cloudflare changelog dated 2025-08-15 about static assets redirects, which I did not open). Treat as NOT VERIFIED.
- `_worker.js` inside the assets folder causes trouble, and `ASSETS` binding must be set by hand on Workers (summary of the Cloudflare migration guide; not opened by me).

---

## 4. Themes and counts

Counts use only the items I opened in section 3.1 (14 items; some touch more than one theme). They show what repeats, not market size.

| Theme | Items | Count |
|---|---|---|
| "Is Pages going away / deprecated?" | 2, 3, 6, 7, and the 2025 articles that assert it (2.5, 2.6) | 4 forum items (+2 articles) |
| "Why Workers (or Pages) for a plain static site?" | 6, 7, 5 | 3 |
| "How to migrate / what breaks after migrating" | 2, 5, 9, 10, 12 | 5 |
| "Custom domain not on Cloudflare / DNS" | 1 (two askers), 4, 11 | 3 askers, 2 threads (plus 11 for CLI domain management) |
| "Docs / setup is hard on Workers" | 6, 8 | 2 |
| "Framework X broke" (Astro) | 9, 10 | 2 |
| "Region choice / limits" | 1 (scottydelta) | 1 |
| "Pricing" | 7 (free and unlimited static) | 1 direct. No forum question about Pages vs Workers cost was seen. |

Reading: "is it dead?" and "what breaks" dominate. Pricing questions are rare in the forums I could read but central in search queries (query 8).

---

## 5. Phrases and wordings seen repeatedly (for headings and FAQ)

Seen in forums and articles:
- "Is Cloudflare Pages deprecated?" / "Pages is deprecated" / "Pages is on the way out" / "Is Cloudflare sunsetting Pages?" (2.3 heading; HN items 2, 3, 6, 7)
- "Should I use Pages or Workers for a static site?" / "Why would Workers be better than Pages for a static site?" (HN item 7; query 4)
- "Pages vs Workers static assets" (Render heading, 2.2)
- "Do I need to migrate my Pages site to Workers?" / "Should you migrate an existing Pages site?" (2.1, 2.4)
- "Workers custom domain outside Cloudflare" / "external DNS" / "domain registered elsewhere" (HN item 1, 4; 2.3; 2.10)
- "What's the difference between Pages and Workers?" (Answer Overflow titles)
- "_headers / _redirects not working" (Answer Overflow title, snippet only)
- "Workers Sites deprecated" (Cloudflare docs wording found by search; not the same as Pages)
- "Pages Functions to Workers" (PR 15193)
- "Does Pages still get new features?" (implied by items 2 and 6)

Render's FAQ (2.2) has 7 questions: migrating, Cloudflare build timeouts, large-site plans, Render bandwidth charges, choosing a starting host, split hosting, keeping config in version control. Mecanik has 6 FAQ questions (text not captured).

"People also ask": **NOT AVAILABLE**. The search tool does not return Google's box. I did not invent any.

---

## 6. Content gaps (asked about, or answered thinly)

1. A plain answer to "which one for my plain static site?" Forum users ask it (HN item 7) while some articles say Pages is fine for pure static (2.4) and others say Workers even for static (2.1). No page I read ends in a short rule with a tie-break.
2. Custom domains on non-Cloudflare DNS. Asked in the HN thread by three people with no Cloudflare reply there. Articles 2.3 and 2.10 mention it; neither gives options. Whether this has changed by late 2026: NOT VERIFIED.
3. What breaks after migrating, in one list: `_headers`, `_redirects`, `ASSETS` binding, `_worker.js` placement, `.assetsignore`, secrets, Functions routing. Only 2.3 has it, and it is 6,000 words long.
4. Easy path for non-JavaScript static site generators (Jekyll, Hugo). HN item 5 and 6 ask; nobody on the pages I read gives a short walkthrough.
5. Prices side by side with dates. Pages-vs-Workers cost comparisons are in 2.1 and 2.2 only, and 2.2 gives no date per figure. No third-party page compares static-only cost with a worked example for a small site. Activepieces (2.7) has worked examples for Workers only, and none for Pages.
6. Old advice still around. "Pages deprecated April 2025" (2.5, 2.6) is still published and still ranks for "is cloudflare pages deprecated". No page I read gives a dated timeline (what was announced when).
7. Region and data location (HN item 1). Not covered by any article I opened.
8. Automatic migration: kentonv says it is planned (Oct 2025, Oct 2026), PR 15193 for it closed unmerged on 1 Dec 2026. No article explains what the current state is. NOT VERIFIED.
9. Build and deploy flow: Git push to deploy. HN item 6 says docs are hard to find; Render (2.2) covers build limits only.
10. Hiding and unfinished items: Pages-only features (Early Hints, branch-deploy controls; 2.10) are mentioned in one page only.

---

## 7. Images, tables and diagrams used by existing articles

- Comparison tables are the standard: Render 3 tables (2.2); Cogley 3 tables (2.3); Mecanik 1 table of 7 rows (2.4); Activepieces 3 tables (2.7); Zenn 8 tables (2.8); Lucky Media 1 large table (2.9); Bejamas 1 choose/look-elsewhere table with icons (2.10).
- A decision table "your situation / choose" appears in Render (2.2) and Activepieces (2.7). Flavio Copes names a "decision chart" (2.1).
- Diagrams: only Cogley uses them (about 7 Mermaid diagrams: architecture, migration steps, config mapping, domain switchover, CI pipeline, troubleshooting trees).
- Screenshots of the Cloudflare dashboard: none seen in any page I opened. Only Activepieces has a screenshot (of its own pricing page).
- Images are mostly stock or decorative: cover image (2.3, 2.4, 2.7), tech logos (2.5, 2.6), calculator and taxi illustrations (2.7), author photos.
- Code blocks: heavy in 2.3, 2.5 and 2.6; none in 2.4, 2.9.
- So: a clear before/after diagram (request path, or "what goes where"), a dashboard screenshot walk-through and a worked small-site cost example are all missing from the pages I opened.

---

## Not verified

- Reddit threads: blocked; nothing read.
- Stack Overflow: blocked; nothing read.
- community.cloudflare.com: blocked (HTTP 403); no forum thread text read.
- GitHub Discussions: search returned zero; none read. Issues and PRs were read through the GitHub API only.
- Answer Overflow threads (4): HTTP 429; titles only.
- morphllm.com comparison page: HTTP 429; title and URL only.
- engineered.at page: body not captured; no verdict.
- Medium "Your Guide to Cloudflare Pages" and the Gartner compare page: not opened.
- "People also ask": the search tool does not provide it.
- Search-result dates: the tool gives none. Only dates shown on pages I opened are listed.
- Word counts are estimates from a summarising fetch tool, not exact counts. Every number in section 2 is "as the page states", not checked against Cloudflare.
- Whether Workers still requires Cloudflare DNS for custom domains in late 2026: only third-party claims (2.3, 2.10, HN 2025). Not checked here.
- Whether PR 15193's automatic migration shipped another way: not checked.
- Whether "Cloudflare announced Pages deprecation in April 2025" is true: only two third-party pages assert it (2.5, 2.6); a Cloudflare engineer on HN denies it (Oct 2025, Apr 2026, Oct 2026). Cloudflare's own docs are covered by the other research files, not this one.
- HN comments by weird-eye-issue, esseph, judge2020 and a few unattributed comments: authors were matched by the fetch tool's summary; two comments had no identifiable author.
- The summarising fetch tool flagged some numbers as doubtful (for example Zenn memory limits). Treat all numbers here as unverified.
