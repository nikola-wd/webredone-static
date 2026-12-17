# SEO and content audit: webredone.com

- **Date:** 2026-12-17
- **Data:** DataForSEO (Labs, live SERPs, Google Ads volumes, Backlinks), the live site, and this repo
- **Not used:** Google Search Console and Analytics. No access to this property during the audit.

## 1. Summary

1. **The site has almost no search traffic.** DataForSEO finds 23 ranking keywords in the US and estimates about 1 visit a month from them.
2. **One page is on page 1:** [Why Latte as a Templating Engine](https://webredone.com/theme-redone/why-latte-as-a-templating-engine/), #8 for "latte templating engine" (live check, 17 Dec).
3. **The migration did not cause the drop.** US keywords fell from 64 in June to 26 in November. The move to Vercel was on 6 December.
4. **The newest post is from 17 December 2022.** The React posts still teach 2022 tooling, and demand for "React in WordPress" is falling.
5. **There are gaps we can win.** The easiest are Latte/Twig/Blade in WordPress, Paraglide JS, and Svelte without SvelteKit. Page 1 for these is made of old forum threads, docs and small personal blogs, and we have shipped work in all three.
6. **The biggest growing topic is Vercel vs Cloudflare** (1,300 searches a month worldwide, 480 to 2,900 within a year). It is harder to win, but we run a site on each.

Most of these are small keywords. Their value is the right visitors and links, not mass traffic.

## 2. The project

| Item | State |
|---|---|
| Stack | Next.js 15.1.12 (App Router), React 19, TypeScript, Tailwind, MDX content |
| Hosting | Vercel Pro: `main` = production, `develop` = staging (noindexed) |
| History | WordPress + Yoast on DreamHost until 2026-12-06 |
| SEO layer | `app/lib/seo.tsx`, built to match the old Yoast output |
| Sitemap | 100 URLs live |
| Blog | 19 posts, about 27,000 words, 2019 to 2022 |
| Theme Redone docs | 59 pages |
| Services | 4 pages |
| Portfolio | 10 case studies |

**Live check, 17 Dec:** the six URLs tested (home, blog, a React post, the Latte page, a service page, the sitemap) return 200 from Vercel, with no `X-Robots-Tag` header. `robots.txt` allows everything.

## 3. What we rank for

### Trend (US)

| Month (2026) | Keywords | Est. visits/month |
|---|---|---|
| June | 64 | 7.7 |
| July | 54 | 2.3 |
| August | 50 | 4.2 |
| September | 46 | 5.6 |
| October | 25 | 2.0 |
| November | 26 | 3.0 |
| Now | 23 | 1.1 |

### US keywords

Volume is US searches per month. KD is DataForSEO's keyword difficulty (0 to 100). "–" means no value recorded. Most positions were recorded between September and November, before the migration.

| Pos. | Keyword | Volume | KD | Page |
|---|---|---|---|---|
| 7 | latte template | 30 | – | Why Latte |
| 20 | wordpress theme react | 10 | 4 | Use React in a WordPress theme |
| 21 | wordpress theme with react | 10 | – | Use React in a WordPress theme |
| 21 | ui style guidelines | 140 | 6 | UI style guide |
| 21 | user interface style guide | 140 | 12 | UI style guide |
| 23 | ui style guides | 140 | 11 | UI style guide |
| 24 | ui style | 390 | 17 | UI style guide |
| 25 | wordpress react theme | 10 | 3 | Use React in a WordPress theme |
| 26 | react and wordpress | 90 | 2 | Use React in a WordPress theme |
| 30 | wordpress react | 90 | 2 | Use React in a WordPress theme |
| 31 | style ui | 390 | 2 | UI style guide |
| 41 | what is cms website | 880 | 33 | What is CMS |
| 43 | web guideline | 20 | – | Web design guideline |
| 49 | guide design web | 390 | 31 | Web design guideline |
| 52–53 | what is (the) gutenberg editor in wordpress | 20 | – | Gutenberg editor |
| 56 | website development guidelines | 90 | 37 | Web design guideline |
| 57 | what is gutenberg wordpress | 30 | – | Gutenberg editor |
| 59 | what is gutenberg | 210 | 34 | Gutenberg editor |
| 59 | styleui | 390 | – | UI style guide |
| 66 | web development style guide | 50 | – | Web design guideline |
| 69 | gutenberg editor | 170 | 51 | Gutenberg editor |
| 73 | what is cms site | 880 | 44 | What is CMS |

**UK:** 12 keywords. Best: "style ui" #18, then React-with-WordPress variants at #25–47.
**India:** 4 keywords, best "what is cms site" #20.

### Live check after the migration (US, 17 Dec)

| Search | Result |
|---|---|
| latte templating engine | **#8, page 1** |
| wordpress react theme | Not in the first ~30 results |
| embed react in wordpress | Not in the first ~30 results |
| ui style guide | Not in the first ~30 results |

Search Console is the place to confirm whether the React and style guide positions are really gone or just moving after the migration.

### Backlinks

446 backlinks from 211 referring domains; DataForSEO spam score 30.

- **Good links came from Theme Redone:** wptavern.com, thewpweekly.com, wp-digest.com, kachibito.net, byteplate.com, npm.io. Others include hostingadvice.com (to the Gutenberg post), hackernoon.com, forem.com and casestudies.com.
- **Many homepage links are spam** (casino sites, "SEO authority backlinks"). They look unsolicited.
- **Edu and gov sites hotlink our style guide images** from `/wp-content/uploads/`. Keep those files in place.

Our best links came from launching something developers could use, not from general articles.

## 4. Problems on the site

**Fixed on 2026-12-17:** service page descriptions, the "admin" author (now "Nikola"), the React post's schema URL, and the four titles that said 2022 (year removed). The rest is open; the Theme Redone update is on hold (Nikola).

| Problem | Where | Suggested fix |
|---|---|---|
| Service pages have no meta description. The text is already written but not output, a deliberate copy of the old Yoast behaviour. | `app/(pages)/services/[slug]/page.tsx:22` | Output `description` from `serviceDetails.ts` |
| 18 of 19 posts have the author "admin", in the schema too | Post frontmatter, `app/lib/seo.tsx` | Use a real name and a short bio |
| The React post's schema points to the other React post | `use-react-in-a-wordpress-theme`, `schemaRefUrl` | Point it to its own URL |
| The schema offers a site search at `/?s=`, which the code does not implement | `app/lib/seo.tsx:27` | Remove the SearchAction |
| Titles still say 2022 | Four posts: design trends, types of websites, UI style guide, SEO pt2 | Update the content, then the title |
| React posts use Gulp, Webpack, Babel, node-sass and Node 14 | Both React posts | Rewrite (section 6, idea 7) |
| Theme Redone is pinned to Node 14.19.1. Last release was November 2022; an issue asking for Node 22 has been open since August 2024. | Theme Redone repo, issue #5 | Support a current Node version before sending new readers there |
| The About page is thin and describes 2018–2019 | About page | Update it |

## 5. Blog writing style

The 19 posts have two or three different voices. **The one to write in is the 2022 developer voice:** both React posts, 7 WordPress plugins, the Gutenberg post and the Theme Redone intro. This choice is an interpretation of the posts and still needs Nikola's confirmation.

| | 2022 developer posts (5) | The other posts (14) |
|---|---|---|
| we / our / us per 1,000 words | 35 | 7 |
| you / your per 1,000 words | 16 | 42 |
| Average sentence | 18 words | 18 words |
| Exclamation marks | 2 | 38 |
| Em dashes | 0 | 3 |

### How it sounds

- **"We" as WebRedone**, with an occasional "I believe".
- **Opinions are stated directly:** "jQuery doesn't exist for us", "If you ask us, it really is time to embrace the modern tech stack", "our humble opinion".
- **It explains why we chose one tool over another.** Example heading: "Why a Combination of Tools Instead of only using WebPack".
- **It uses real project experience**, including what we avoid and what did not work well.
- **The tone is relaxed:** "tho", "kinda", "a breeze", "out of the box", "voila", "wrap your head around", "Let that sink in", "And that's a wrap", a rare 🙂.

### How a post is built

1. One or two paragraphs on what the post covers and who it is for.
2. H2s written as questions or long descriptive lines.
3. Short paragraphs, two to five sentences.
4. A numbered list of the tools or the stack.
5. One section per file, with the file name in bold and the full code.
6. Screenshots or GIFs from the real project.
7. A short FAQ.
8. A friendly close: "feel free to say hi".

Internal links appear throughout, with the Theme Redone box in the middle and at the end.

### Rules for new posts

- Use "we". Give the opinion first, then the reason.
- Use a real project, real code and real numbers in every post.
- Do not use em dashes.
- One or two casual expressions per section is enough.
- Fix the language slips instead of copying them: missing articles, "sneak pick", "state-of-art", long run-on sentences.
- Write names correctly: webpack, JavaScript, WordPress, SvelteKit.

**Do not copy** the 2019–2020 posts (generic agency tone, repeated bold keywords, very long bullets) or the three SEO posts (a different, chatty copywriter voice).

## 6. Content gaps

Volumes are searches per month. "Change" compares worldwide volume in December 2025 with November 2026, so it includes some seasonality. KD is for the US.

### Overview

| # | Idea | Main keyword | World | US | KD | Change | Chance |
|---|---|---|---|---|---|---|---|
| 1 | Latte vs Twig vs Blade in WordPress | timber wordpress | 390 | 50 | 24 | 480 → 260 | **Easy** |
| 2 | Paraglide JS with Svelte 5 and Vite | paraglide js | 1,300 | 90 | 21 | 1,000 → 880 | **Easy to medium** |
| 3 | Svelte without SvelteKit | svelte vs sveltekit | 480 | 140 | 1 | 590 → 320 | **Easy to medium** |
| 4 | WordPress to Next.js, SEO kept | nextjs vs wordpress | 260 | 50 | – | 170 → 260 | **Medium** |
| 5 | Vercel vs Cloudflare | vercel vs cloudflare | 1,300 | 480 | – | 480 → 2,900 | **Medium to hard** |
| 6 | White label WordPress service page | white label wordpress development | 260 | 70 | 9 | 170 → 260 | **Medium** |
| 7 | Rewrite the React in WordPress post | react and wordpress | 880 | 90 | 2 | 1,600 → 480 | **Medium, shrinking** |
| 8 | VOICEVOX in English | voicevox english | 260 | 70 | 4 | 260 → 210 | **Easy, needs a decision** |

### 1. Latte vs Twig vs Blade in WordPress

- **Working title:** "Latte vs Twig vs Blade: Why We Chose Latte for Our WordPress Theme"
- **Why we can win:** we are already #8 for the Latte query. For "latte vs twig", #1 is a Medium post, followed by Reddit, LibHunt and devRant. For "wordpress templating engine", page 1 includes a 2018 StackExchange thread, a 2016 CSS-Tricks post and a closed Stack Overflow question.
- **Related keywords (world):** roots sage 880 (KD 21), php template engine 260 (KD 59), sage wordpress theme 170 (KD 6), twig vs blade 90, wordpress twig 90 (KD 25), latte php 70, latte template 70.
- **What we have:** Theme Redone itself and the side-by-side PHP/Latte examples in the docs.
- **Angle:** build the same Gutenberg block in plain PHP, Latte, Twig (Timber) and Blade (Sage), then say what we would pick.
- **Follow-up:** "Theme Redone vs Sage vs Timber".
- **Link from:** the existing Latte docs page. That page stays as it is.

### 2. Paraglide JS with Svelte 5 and Vite

- **Working title:** "Paraglide JS Without SvelteKit: How We Translated a Svelte 5 App"
- **Why we can win:** GitHub and the official docs hold the top, but personal blogs are at #9 and #10, one of them from 2024.
- **Related keywords (world):** svelte i18n 390 (720 → 170), paraglide sveltekit 70, inlang paraglide 30.
- **What we have:** Hiragame runs Paraglide JS 3.2.2 in English and French on plain Vite.
- **Angle:** the full setup with real files, static pages per language, hreflang, and what went wrong.

### 3. Svelte without SvelteKit

- **Working title:** "Do You Need SvelteKit? We Built a Svelte 5 App Without It"
- **Why we can win:** "svelte vs sveltekit" has KD 1, and small blogs are on page 1. "svelte without sveltekit" shows Reddit, a 2023 dev.to post, GitHub issues and Hacker News.
- **Related keywords (world):** svelte vs react 3,600 (KD 1), svelte performance 880, svelte 5 runes 210 (KD 6), svelte pwa 170 (KD 14), svelte without sveltekit 50.
- **What we have:** Hiragame: Svelte 5, Vite, TypeScript, Cloudflare Workers, no SvelteKit.
- **Angle:** what SvelteKit would have given us, what we wrote ourselves, and when we would choose SvelteKit instead.
- **Publish with idea 2** and link the two posts to each other and to the Hiragame case study.

### 4. WordPress to Next.js with the SEO kept

- **Working title:** "How We Moved Our Site From WordPress to Next.js and Kept the Yoast SEO"
- **Why it is worth it:** this is a service we can sell. Advertisers pay about $22 a click for "nextjs vs wordpress".
- **Competition:** "wordpress to nextjs" has a weak page 1 (dev.to, a small Medium post, a Cursor forum thread). The version with "without losing SEO" already has several small-agency posts from 2025–2026.
- **Related keywords (world):** site migration seo checklist 390 (KD 31, 110 → 390), wordpress to static site 210 (KD 13), wordpress to astro 110 (KD 11, 50 → 210), wordpress to nextjs 50 (KD 6), domain migration seo 40 (KD 5).
- **What we have:** this repo. 99 pages moved, matching Yoast titles, meta and schema, 31 `wp-content` files kept at their URLs, a noindexed staging site, and a written DNS plan.
- **Timing:** the rankings were already falling before the move, so do not claim that traffic was kept until Search Console shows it. A "how we did it" post can go out now, with results added later.

### 5. Vercel vs Cloudflare

- **Working title:** "Vercel vs Cloudflare: We Run One Site on Each"
- **Why it is worth it:** the strongest growth in this audit.
- **Competition:** Reddit, vercel.com and several recent company blogs. Expect a slower climb.
- **Related keywords (world):** cloudflare vs vercel 1,000 (480 → 1,900), cloudflare pages vs workers 590 (KD 4, 390 → 880), cloudflare pages vs vercel 480 (260 → 720), cloudflare workers static assets 260 (KD 16, 110 → 390), vercel hobby vs pro 170 (KD 9, 70 → 210), cloudflare workers vs vercel 170 (110 → 260).
- **What we have:** WebRedone on Vercel Pro and Hiragame on Cloudflare Workers.
- **Needed from Nikola:** real bills and traffic for both. Without them this is one more generic comparison.
- **Start smaller:** "Cloudflare Pages vs Workers for a Static Site" has KD 4 and doubled during the year.

### 6. White label WordPress development (service page)

- **Why it is worth it:** people searching for this are agencies looking for a partner. "white label wordpress development agency" went from 50 to 210.
- **Competition:** page 1 is agency service pages for exactly this phrase, plus guides. We have no such page.
- **Related keywords (world):** white label web development 480, custom wordpress development services 480 (KD 8), white label wordpress development agency 140.
- **What we have:** our Clutch post says we build WordPress sites for Bixlabs' clients. Confirm that this is current and that they agree to be named.

### 7. Rewrite the React in WordPress post

- **Why:** in autumn it ranked #20–30 for five keywords with KD 2–4, so an update is cheaper than a new post. The live check on 17 December did not find it in the first ~30 results for "wordpress react theme".
- **What to change:** replace Gulp, Webpack and node-sass with current tooling, test every code sample, fix the schema URL, and update the date after the content is really updated. Keep the URL.
- **Limit:** demand fell from 1,600 to 480 during the year. Do it once and do not build a series on it.

### 8. VOICEVOX in English

- **Why we can win:** page 1 has an unofficial GitHub guide, a two-comment Reddit thread and off-topic results.
- **Related keywords (world):** voicevox 49,500 (KD 22, mostly Japanese demand likely), japanese text to speech 3,600, voicevox api 720, voicevox engine 260 (260 → 390), voicevox download 140.
- **Decision needed first:** the article would say publicly which tool makes Hiragame's audio. The case study only says "generated audio". It could be written without naming Hiragame.
- **Before writing:** read the licence terms for the engine and each voice at the source.
- **Fit:** weakest for WebRedone's services.

### Skip these

| Topic | Reason |
|---|---|
| What is CMS, Gutenberg editor, UI style guide | Large sites and AI Overviews hold page 1 |
| ACF blocks vs native blocks | Several new posts from September 2026, and "acf blocks" fell from 1,000 to 390 |
| Next.js metadata, sitemap, JSON-LD, next-mdx-remote | Demand is falling fast |
| Web development Serbia | 10 searches a month, KD 47 |

## 7. Suggested order

1. **Quick fixes:** service page descriptions, author name, wrong schema URL, SearchAction.
2. **Latte vs Twig vs Blade.** Best chance, closest to our own product.
3. **Svelte without SvelteKit** and **Paraglide JS**, published together.
4. **White label service page.**
5. **WordPress to Next.js**, then add the results when Search Console has enough data.
6. **Cloudflare Pages vs Workers**, then the full **Vercel vs Cloudflare** comparison.
7. **Rewrite the React post.**

Share ideas 1 to 3 where those developers already are (the Svelte, Nette/Latte and WordPress communities). Theme Redone shows that this is how the site earned its good links.

## 8. Limits of this data

- Volumes are Google Ads estimates. Close variants are often grouped under one number.
- DataForSEO does not see every keyword, so small rankings may be missing.
- Rankings were recorded on different dates. The live checks are from 17 December only.
- KD is an estimate based mostly on links. "Chance" in section 6 also uses a manual look at page 1.
- AI Overviews appear on most of the searches checked, so even a good position can bring fewer clicks.
