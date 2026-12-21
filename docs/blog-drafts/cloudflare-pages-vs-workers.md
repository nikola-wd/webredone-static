# Blog draft: Cloudflare Pages vs Workers

- **Status:** post file created on 21 December 2026 at `app/data/blog/cloudflare-pages-vs-workers/index.mdx`, then audited a second time and corrected. Not committed, not published. Images are still to do (a plain placeholder stands in for the hero).
- **Prepared:** 2026-12-21
- **Future URL:** `/blog/cloudflare-pages-vs-workers/`
- **Background:** idea picked by Nikola on 21 December 2026 from [the blog ideas list](../blog-ideas-2026-12-21.md)
- **Research files:** [cloudflare-pages-vs-workers-research/](cloudflare-pages-vs-workers-research/) (four files written by research agents, then checked by Claude against Cloudflare's own pages; see section 9)

## 1. What this post should do

| | |
|---|---|
| Main keyword | cloudflare pages vs workers: 170 searches a month in the US, difficulty 4 |
| Also covers | See the keyword table below |
| Reader | A developer or site owner who hosts on Cloudflare, or is about to, and has to pick one of the two |
| What they want | Which one to use, whether Pages is going away, what it costs, and what breaks if they move |
| What we get | Qualified visits from people who build and host websites, on a topic where most pages are older than Cloudflare's latest changes |

Demand is growing. "cloudflare pages vs workers" went from 110 to 260 searches a month in the US between December 2025 and November 2026. The reverse spelling went from 90 to 170.

### Keywords (DataForSEO, US, checked 21 December 2026)

| Keyword | US / month | Difficulty | Dec 2025 → Nov 2026 | Where the post covers it |
|---|---|---|---|---|
| cloudflare pages vs workers | 170 | 4 | 110 → 260 | Title, H1, slug, meta description, first H2 |
| cloudflare workers vs pages | 110 | 39 | 90 → 170 | Same page, same intent |
| cloudflare pages pricing | 590 | 67 | 390 → 720 | H2 "How much do Cloudflare Pages and Workers cost?" |
| cloudflare workers pricing | 880 | 33 | – | Same H2, price table |
| cloudflare free hosting | 480 | 38 | 260 → 1,000 | Cost section and two FAQ answers |
| cloudflare pages free / is cloudflare pages free | 260 / 170 | – | – | FAQ "Is Cloudflare Pages free?" |
| cloudflare workers free tier | 170 | – | – | FAQ "Is it free to host a static site on Cloudflare Workers?" |
| cloudflare static site hosting | 110 | 14 | – | H2 "How do you host a static site on Cloudflare Workers?" |
| cloudflare workers static assets | 50 | 16 | – | Difference section and the static site section |
| cloudflare pages deprecated / is cloudflare pages deprecated | 30 / 20 | – | – | H2 "Is Cloudflare Pages deprecated?" |
| astro cloudflare | 260 | 45 | – | H2 about Astro, SvelteKit and Next.js |
| wrangler deploy / wrangler toml | 140 / 110 | – / 9 | – | Static site section (the config file and the command) |
| cloudflare pages custom domain | 70 | – | – | FAQ about domains that aren't on Cloudflare |
| what is cloudflare pages / what is cloudflare workers | 110 / 260 | – | – | First two paragraphs of the difference section |

**Left out on purpose:** "vercel vs cloudflare" (480, growing), "cloudflare vs netlify" (110), "cloudflare pages vs vercel" (110) and "cloudflare pages vs github pages" (110). They are other comparisons. "Netlify vs Vercel" is already on the approved list for a later post, so these fit better there or in a post of their own.

**Head terms we will not win with this post:** "cloudflare pages" (18,100, difficulty 49), "cloudflare workers" (6,600, difficulty 96) and "cloudflare hosting" (3,600, difficulty 76). Cloudflare's own pages hold them.

**Search intent:** a decision. People want to know which one to pick now, and whether the old advice ("Pages for sites, Workers for code") still holds.

### Who is on page 1 and 2 now (US, 21 December 2026)

| # | Page | What it lacks |
|---|---|---|
| 1 | Cloudflare docs, "Migrate from Pages to Workers" (updated 30 Nov 2026) | A long how-to. Doesn't answer "which one" in a sentence, and doesn't talk about price |
| 2 | Reddit, r/CloudFlare "Workers vs Pages", about a year old | Short opinions, older than most of the changes |
| 3 | justaftermidnight247.com, Dec 2025 | A year old |
| 4 | brycewray.com, "From Pages to Workers (again)", May 2025 | One person's move, a year and a half old |
| 5 | flaviocopes.com, "Cloudflare Pages vs Workers: which should you choose?", updated 4 Nov 2026, about 3,300 words | The strongest page. No dated timeline, nothing about the new `cf` command (released after it), no single list of what changes on a move |
| 6 | cloudflare.com, Workers & Pages pricing | Prices only |
| 7 to 10 | GitHub discussion, a 5-year-old YouTube video, an Answer Overflow thread from 2023, a 2-year-old Medium post | Out of date |
| 11 | bejamas.com, "Cloudflare Pages in 2026: Why We Deploy to Workers", about 1,200 words | No numbers, no steps |
| 17 | Hacker News, "Cloudflare recommends migrating from Pages to Workers", Aug 2025 | Three people ask about domains that aren't on Cloudflare. Nobody answers |

Other pages that showed up for nearby searches (read by a research agent, details in research file 04): Render's comparison (a competitor, 2 Dec 2026), a 6,000-word migration guide on dev.to (March 2026), mecanik.dev (June 2026, no numbers), and two posts on vibecodingwithfred.com from October 2025 that say Cloudflare deprecated Pages in April 2025. They give no source for that, and Cloudflare's April 2025 post says Pages stays supported.

### Our angle

1. **A straight answer first,** with one clear exception (a domain whose DNS can't move to Cloudflare).
2. **"Is Pages deprecated?" answered with dates and sources.** Several pages that rank say it is. Cloudflare has never said so.
3. **Current to 21 December 2026.** Cloudflare released version 1.0 of a new command-line tool on 8 December 2026. The strongest page on page 1 was last updated on 4 November.
4. **One list of what changes when you move,** in plain words. The only complete one we found is inside a 6,000-word guide.
5. **Prices in one table,** with Cloudflare's own worked example, and the two cases where static files stop being free.
6. **The domain question,** which people ask and nobody on page 1 answers.

The post makes no "we tested" claims. Everything in it comes from Cloudflare's docs, blog and changelog, plus two public comments by the tech lead of Workers. The config file in the post was checked with a Wrangler dry run (section 7), which uploads nothing.

**Open, for Nikola:** the draft doesn't mention Hiragame or any site of ours. See section 4.

## 2. Post settings

```yaml
slug: "cloudflare-pages-vs-workers"
title: "Cloudflare Pages vs Workers: Which One to Use? - Web Redone"
metaDescription: "Cloudflare Pages vs Workers: which one to use, whether Pages is deprecated, what each costs (static sites are free on both), and what changes when you move."
heading: "Cloudflare Pages vs Workers: which one to use, and is Pages deprecated?"
ogTitle: "Cloudflare Pages vs Workers: which one to use, and is Pages deprecated?"
ogDescription: "Cloudflare Pages vs Workers: which one to use, whether Pages is deprecated, what each costs (static sites are free on both), and what changes when you move."
twitterTitle: ""
author: "Nikola"
headline: "Cloudflare Pages vs Workers: which one to use, and is Pages deprecated?"
readingTime: "17 minutes"
wordCount: 3547
datePublished: "SET ON PUBLISHING"
dateModified: "SET ON PUBLISHING"
displayDate: "SET ON PUBLISHING"
image:
  url: "https://webredone.com/img/blog/cloudflare-pages-vs-workers/cloudflare-pages-vs-workers-webredone.jpg"
  local: "/img/blog/cloudflare-pages-vs-workers/cloudflare-pages-vs-workers-webredone.jpg"
  width: 1920
  height: 900
  type: "image/jpeg"
  caption: "SEE THE HERO ALT IN SECTION 5"
```

No year in the title. The post says "as of 21 December 2026" in the text instead, so the title doesn't go stale in January.

## 3. The draft

The text now lives in `app/data/blog/cloudflare-pages-vs-workers/index.mdx`. Edit it there, not here. The first draft that stood in this section was copied into that file on 21 December 2026 and then changed by the second audit (section 9).

Section order in the post: intro, which one to use, the difference, is Pages deprecated, how to host a static site on Workers (with the `cf` command), frameworks, pricing, should you move (with the ten changes), questions, ending.

**Count:** 3,547 words with the tables, 17 minutes at 206 words a minute (same method as the earlier posts). The first draft was 2,740 words; the second audit added explanations of terms and several corrections. Count again after edits.

## 4. Lines that speak for us

These lines are opinions, or say what we'd do. None is approved yet.

| Line in the draft | Why it needs approval |
|---|---|
| "For a new website or app, use Cloudflare Workers." | The main conclusion. It matches Cloudflare's own recommendation |
| "We'd pick Pages for a new project in one case only" | Opinion. Based on the one feature Pages has and Workers lacks (subdomains with DNS elsewhere) |
| "So we'd treat Pages as a product that keeps working but gets few new features." | Our reading of the 2026 changelog and the April 2025 post. Cloudflare doesn't say it in these words |
| "We wouldn't move a working site just because Cloudflare now recommends Workers." | Opinion |
| "We'd move when the site needs something that Pages doesn't have" | Opinion |
| "We show Wrangler in this article, because..." | A choice. Cloudflare calls `cf` the recommended default since 8 December 2026 |
| "we'd go with Workers, even for a plain static site" | Opinion, in the ending |

**Open decisions for Nikola**

1. **Our own experience.** The post says nothing about sites we run. The Hiragame case study on webredone.com already says it is "hosted on Cloudflare", and its repo has a real Workers config with static assets. A sentence such as "We run a site this way ourselves" would add first-hand weight. It is not in the draft, because the two earlier posts were told not to mention Hiragame, and this post has no instruction either way.
2. **Wrangler or `cf` in the how-to.** The post leads with Wrangler and gives `cf` its own short section. The other way around is possible.
3. ~~A dashboard screenshot.~~ Done on 21 December 2026: two screenshots taken in Nikola's account and placed in the post (Images D and E in section 5).
4. **Trademark note.** Cloudflare's trademark page asks for a ®, ™ or ℠ mark the first time a Cloudflare trademark appears in text, and for an attribution statement at the bottom of the page. The draft has neither. What the page says is in section 5. Whether a blog post has to follow it is a legal question that this doc does not answer.
5. **Length.** The post is 3,547 words (17 minutes). The Svelte post is 2,677. The definitions list after the comparison table (about 110 words) and the `cf` section (about 110 words) are the easiest parts to cut if it should be shorter.
6. **The other comparisons.** "Vercel vs Cloudflare" and "Cloudflare vs Netlify" are left for later posts. If they get written, this post should link to them.

## 5. Images

Same look as the Svelte and AI posts: isometric 3D render, dark navy background (#0c1824), blue glass and blue metal (#1d81cc), one warm accent colour, no text in the picture. Here the accent is orange.

**No Cloudflare logo in any image in the post.** Cloudflare's trademark guidelines (https://www.cloudflare.com/trademark/, read 21 December 2026) say that word marks may be used in text to identify Cloudflare products, and that use of the Cloudflare logos, other than its web badges, requires written permission. The same page says its trademarks and logos may not be used in a way that implies affiliation or endorsement. So the pictures show the idea, and the names stay in the text. **Decided by Nikola on 21 December 2026: the Cloudflare logo is not used.** A hero variant with the logo was made for him to look at and was deleted after his decision.

No credit or source lines under the images.

| Image | File | Size | Where |
|---|---|---|---|
| A, hero (done) | `cloudflare-pages-vs-workers-webredone.jpg` | 1920×900 JPEG, quality 88, 168 kB | Front matter |
| B, files served from the nearest location (done) | `cloudflare-workers-static-assets-global-network-webredone.webp` | 1600×900 WebP, 78 kB | In "What is the difference", before the comparison table |
| C, moving a site (done) | `migrate-cloudflare-pages-to-workers-webredone.webp` | 1600×900 WebP, 32 kB | After the ten-item list of what changes when you migrate |
| D, screenshot (done) | `cloudflare-dashboard-create-app-legacy-pages-webredone.webp` | 1600×900 WebP | In "Is Cloudflare Pages deprecated?", after the timeline |
| E, screenshot (done) | `cloudflare-workers-custom-domain-dialog-webredone.webp` | 1600×900 WebP | In "Should you move from Pages to Workers?", after the domain paragraph |

Folder: `public/img/blog/cloudflare-pages-vs-workers/`.

### Image A: hero (first plan)

- **Meaning:** two homes for the same website. The old one is a stack of pages. The new one is a machine room that holds the same pages and can also do work.
- **Ratio:** 16:9, cropped to 1920×900. Everything stays in the middle 80%.
- **Alt** (the `caption` setting): "A stack of glass web pages on a small platform next to a larger glass platform that holds the same pages beside glowing orange machinery, like a website on Cloudflare Pages and the same website on Cloudflare Workers"

```text
Create a wide 16:9 image.

Style: clean isometric 3D render, like an illustration on a modern web agency's website. Dark navy background (#0c1824) with a very fine, faint grid on the floor that fades into the dark. Objects made of translucent blue glass and blue metal (#1d81cc), lit by a soft blue glow, with gentle reflections on the floor. Calm and minimal, with plenty of dark empty space.

Meaning: the picture shows two homes for the same website. On the left it is only a stack of pages. On the right the same pages live inside a bigger platform that can also run machinery.

Left: a small round glass platform. On it stands a neat stack of five thin upright glass sheets, like web pages, each filled with plain glass blocks.

Right: a larger round glass platform, about twice as wide. On its left half stands the same stack of five glass sheets. On its right half stand three small glass machines with slowly turning gears inside, glowing warm orange.

Between the two platforms: one thin glowing blue line on the floor, like a path from the small platform to the large one.

Keep everything inside the middle 80% of the height and the middle 80% of the width, because the top, bottom and sides will be cropped.

The orange glow inside the machines is the only warm colour. No text, letters, numbers, logos, icons, clouds, people or watermarks. The glass sheets hold plain blocks, not fake writing.
```

### Image B: how a request is answered (first plan, replaced by the network map picture)

- **Meaning:** a request that matches a file is served straight away, and only the rest goes to your code.
- **Alt:** "A beam of light entering a glass gate and splitting in two, with the wide path going straight to a shelf of glass files and a thin orange path going to a small machine, like Cloudflare Workers serving static files without running code"

```text
Create a wide 16:9 image.

Style: clean isometric 3D render. Dark navy background (#0c1824) with a very fine, faint grid on the floor. Objects made of translucent blue glass and blue metal (#1d81cc), lit by a soft blue glow, with gentle reflections. Calm and minimal, with plenty of dark empty space.

Meaning: most requests to a website are answered directly with a ready file. Only a few need a machine to do work.

Left: a bright blue beam of light travels along the floor from the left edge to a small glass gate in the middle.

At the gate the beam splits in two. The wide, bright blue path continues straight to a tall glass shelf on the upper right, filled with thin glass sheets, like files. The thin path bends to the lower right, turns warm orange, and ends at one small glass machine with a gear inside that glows orange.

The orange path and the orange gear are the only warm colour.

No text, letters, numbers, logos, icons, clouds, people or watermarks. The glass sheets hold plain blocks, not fake writing.
```

### Image C: moving a site (first plan)

- **Meaning:** the move from Pages to Workers, with a short list of things to carry over.
- **Alt:** "Glass boxes travelling on a glowing track from a small glass platform to a larger one, with one orange box in the middle, like moving a website from Cloudflare Pages to Cloudflare Workers piece by piece"

```text
Create a wide 16:9 image.

Style: clean isometric 3D render. Dark navy background (#0c1824) with a very fine, faint grid on the floor. Objects made of translucent blue glass and blue metal (#1d81cc), lit by a soft blue glow, with gentle reflections. Calm and minimal, with plenty of dark empty space.

Meaning: a website is being moved from one home to another, piece by piece, in good order.

Left: a small round glass platform, almost empty, with one last glass box on it.

Right: a larger round glass platform with a tidy row of four glass boxes already placed on it.

Between them: a straight glowing blue track on the floor. Three glass boxes are travelling along it from left to right, evenly spaced. The box in the middle glows warm orange.

The orange box is the only warm colour.

No text, letters, numbers, logos, icons, clouds, people or watermarks. The boxes are plain, with nothing written on them.
```

### Images A, B and C: made (21 December 2026)

Made the same way as the images of the AI post: search for source images first, then ChatGPT (Nikola's account) with the source and style images attached, then check, crop and convert. The three prompts further down are the first plan; the prompts that were used are close to them and are summarised here.

**What the search found** (all pages read on 21 December 2026; this lists what each page says, not legal advice):

| Source | What it offers | What its page says | Used? |
|---|---|---|---|
| Cloudflare press kit, https://www.cloudflare.com/press/press-kit/ | Company logos (transparent and white background), a "Global network" image (world map with orange dots, no logo in it), web badges, videos, headshots | "Download assets including images, videos, b-roll, and more." No sentence about permitted use on that page | The network map was attached in ChatGPT as the model for Image B. The file itself is not in the post |
| Cloudflare trademark guidelines, https://www.cloudflare.com/trademark/ | Rules for names and logos | Logo use, other than the web badges, "requires our written permission"; names may be used in text to identify products | Reason the post's images have no logo |
| Astro press page | Logo files | "Use our logo in a blog post or video about Astro"; do not modify or recolour | Not used: no framework image was made |
| Svelte branding README | Logo files | Use must be accurate and must not imply endorsement | Not used |
| Next.js / Vercel trademark page | General trademark policy | No clear sentence about logo use in articles found | Not used |
| Wikimedia Commons | Copies of the Cloudflare logo (SVG, PNG) and one office photo | Each file has its own licence note; the logo is still Cloudflare's trademark | Not used |
| Unsplash, search "cloudflare" | 4 results, none of Cloudflare (clouds, a sunset, a plane, a terminal window) | | Nothing usable |
| Pexels, search "cloudflare" | Only cloud and sky photos | | Nothing usable |

**What was made:**

- **A, hero.** Style image attached: `svelte-without-sveltekit-build-it-yourself-webredone.webp` from the Svelte post. Prompt as planned (two platforms, five glass sheets, three machines with orange gears, a blue line between them). First result used. Cropped from 1672×941 to 1920×900.
  - Alt (the `caption` setting): "A stack of glass web pages on a small glass platform, joined by a glowing line to a larger platform that holds the same pages next to three glass machines with orange gears, like a website on Cloudflare Pages and the same website on Cloudflare Workers"
- **B, changed from the plan.** The planned picture (a beam that splits at a gate) was replaced by a picture built on Cloudflare's own network map, because that is the one real Cloudflare image the search found that carries no logo. Attached: the style image and the press-kit map. The result is a glass world map with orange dots where the press-kit map has them, a small browser window in the lower left, and one beam from the window to the nearest dot with a glass sheet above it. It is a drawing, not a copy: the dots are not an exact list of Cloudflare's locations.
  - Alt: "A glass world map covered with glowing orange dots, and a small browser window that gets a web page from the nearest dot, like Cloudflare serving a website's files from a location close to the visitor"
  - The sentence before it gained one fact so the picture has something to show: "Cloudflare's network is in more than 330 cities." (source in section 7).
- **C.** Style image attached, prompt as planned. First result used. Alt as planned.
- **Hero variant with the Cloudflare logo: made, shown to Nikola, not used, deleted.** He decided on 21 December 2026 not to use the logo. If it is ever wanted again: the hero scene, smaller, with a white card above it; ChatGPT redraws the logo with wrong proportions, so Cloudflare's own press-kit file has to be pasted over it.

All three were checked: no letters, numbers, logos, faces or marks in the corners; orange only on the gears, the dots and the one box; the hero's subject sits inside the middle 80% and is not clipped on the post page or on the blog list card.

### Images D and E: dashboard screenshots (done, 21 December 2026)

Both were taken in Nikola's Cloudflare account, at his request, and are in the post.

- **D, the create screen.** "Make something new" with the options to connect GitHub or GitLab, pick a template or upload static files, and below them the line "Need to use the legacy Pages workflow? Continue to Pages".
- **E, the Connect domain window of a Worker.** It says "Connect your Worker to a domain in your account." and lists only domains in the account.

How they were made safe to publish:

- Each is a crop of the middle of the screen. The account name, the account ID, the sidebar and the Cloudflare logo are outside the crop.
- In E, every real name was replaced in the page before the screenshot: the seven domains in the list became example names (example.com, example.org, my-shop.com and so on), and the Worker and account names in the dimmed background became "my-site" and "my-account".
- In D, the small dots that show whether GitHub and GitLab are connected were hidden.
- Nothing was changed in the account. The pages were only opened and read; both windows were closed with Cancel.

If either has to be retaken: the crop is 960×540 CSS pixels, saved at 1456×819 and resized to 1600×900.

### Check every generated image

- No letters, fake text, logos or generator mark in the corners
- Orange is only where the prompt puts it
- Hero: nothing important in the outer 10% on any side, and at least 1920 px wide before cropping
- Still clear at 400 px wide
- Hero JPEG under about 200 kB

## 6. Links

### From this post to our pages

All of these are in the post.

| To | Where in the post |
|---|---|
| `/blog/web-hosting-explained-a-beginners-guide/` | Difference section, after the Pages paragraph |
| `/blog/website-load-time-optimization-and-why-it-matters/` | Difference section, the static assets paragraph |
| `/blog/what-is-cms-content-management-system/` | Difference section, on the words "static site" (that post explains static sites). Added in the second audit |
| `/blog/svelte-vs-sveltekit/` | Frameworks section, SvelteKit line |
| `/services/javascript-development/` | Ending. Changed from front-end development in the second audit: this service page lists Next, SvelteKit and Node.js, and the AI post already links front-end development twice |
| `/contact-us/` | Ending |

**Left out on purpose:** Theme Redone links (standing rule), and the Hiragame case study (open decision 1 in section 4).

### From our pages to this post

**Done on 21 December 2026 (Nikola's choice): the Svelte post, the hosting guide, the CMS post and the "Latest Blog Posts" card.** The CMS post was found later and is not in the table: after "They make development and “going live” much faster." it now says "Hosting a static site can also be free, and we compare two ways to do it in [Cloudflare Pages vs Workers](/blog/cloudflare-pages-vs-workers/)." The card dropped the hosting guide, not the oldest post by date. Not done, by his choice: the load-time post, the types-of-websites post, the AI post and the Hiragame case study.

| From | Change |
|---|---|
| `/blog/svelte-vs-sveltekit/` | After "There are official ones for Vercel, Cloudflare, Netlify, Node and Bun servers, and one that creates plain static files." add: "If you host on Cloudflare, we explain which of its two products to use in [Cloudflare Pages vs Workers](/blog/cloudflare-pages-vs-workers/)." |
| `/blog/web-hosting-explained-a-beginners-guide/` | At the end of "Web Hosting Companies", one new paragraph: "For static websites, there's also Cloudflare, which has two hosting products that serve your files from servers around the world. We compare them in [Cloudflare Pages vs Workers](/blog/cloudflare-pages-vs-workers/)." Moved here in the second audit: under "Types of Web Hosting" it read like a fourth type without a heading. |
| `/blog/website-load-time-optimization-and-why-it-matters/` | Point 5, "Poorly configured servers": add "Where your files are served from matters too. Cloudflare serves them from a location close to each visitor, and we compare its two products in [Cloudflare Pages vs Workers](/blog/cloudflare-pages-vs-workers/)." Weaker fit than the first two, because server location isn't really a "poorly configured server". |
| `/blog/types-of-websites-and-how-they-differ/` | The brochure-site paragraph says such content is "far more static". A link is possible, but it is a stretch. Suggest skipping it. |
| About, Portfolio, Services and every case study | Add the post first in "Latest Blog Posts" (`app/components/Sections/LatestBlogPosts.tsx`) and take out the oldest card. |

The blog list and the sitemap pick up the post automatically.

### Links to sources inside the post

All in the post now, on the words that make the claim. External links open in a new tab through `MdxLink` (checked in the browser: 11 links, all new tab).

| Claim | Link |
|---|---|
| "Cloudflare's own Pages docs tell you to start there" | https://developers.cloudflare.com/pages/ |
| "8 April 2025: Cloudflare's blog" | https://blog.cloudflare.com/full-stack-development-on-cloudflare-workers/ |
| "writes on Hacker News" (24 November 2025) | https://news.ycombinator.com/item?id=46037452 |
| "he writes" (10 April 2026) | https://news.ycombinator.com/item?id=47717013 (the comment itself; 47715250 is the comment it answers) |
| "again in October 2026" | https://news.ycombinator.com/item?id=49973858 |
| "Its changelog" (Pages) | https://developers.cloudflare.com/changelog/product/pages/ |
| "From version 4.68.0, Wrangler tries to detect" | https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/ |
| "released version 1.0 of a new command-line tool" | https://developers.cloudflare.com/changelog/post/2026-12-08-general-availability/ |
| "Cloudflare's pricing page has an example" | https://developers.cloudflare.com/workers/platform/pricing/ |
| "Cloudflare's guide says the move is" | https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/ |
| "Cloudflare now recommends vinext" | https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/ |

Eleven links to Cloudflare and Hacker News. The Pages docs, the `cf` release note and the migration guide matter most.

## 7. Facts and sources

Checked on 21 December 2026. "Raw page" means Claude read the page's own text, not a summary of it. Dates in brackets are the page's "last modified" date.

| Fact in the post | Source |
|---|---|
| Pages docs say new static sites and full-stack apps should start with Workers, and point existing users to the migration guide | Pages docs home (28 Nov 2026) and Pages "Get started" (30 Nov 2026), raw pages |
| Static assets on Workers started as a beta in September 2024 | Cloudflare blog, "Your frontend, backend, and database — now in one Cloudflare Worker", published 8 April 2025, raw page |
| 8 April 2025: start new projects on Workers; Pages "will continue to be supported"; all new feature work goes into Workers | Same blog post |
| 10 April 2026: new Pages projects can still be created, the dashboard puts Workers first, "we will not break existing sites using Pages", auto-migration or continued support | Hacker News comment by kentonv, 10 April 2026, read through the Hacker News API. His profile says "Tech lead for Cloudflare Workers" |
| Pages changelog has five entries in 2026 (23 Jan, 11 Aug, 23 Oct, 10 Nov, 19 Nov), three shared with Workers | https://developers.cloudflare.com/changelog/product/pages/, raw page |
| No end date for Pages, and the word "deprecated" isn't used for Pages | Not found on any Cloudflare page read for this post (list in the research files). This is "not found", not proof that it exists nowhere |
| Minimal config: `name`, `compatibility_date`, `assets.directory`, `not_found_handling` | Workers "Static Site Generation" page (25 Aug 2026) and the migration guide (30 Nov 2026), raw pages. The exact file in the post passed `wrangler deploy --dry-run` on Wrangler 4.160.0 with a two-file test folder. A dry run uploads nothing |
| `"single-page-application"` serves `index.html` for unknown URLs | Workers "Single Page Application" page |
| No `main` means only files are served | Astro guide on Workers (30 Nov 2026) |
| `wrangler deploy` without a config detects the project from Wrangler 4.68.0, including a plain folder with `index.html` | "Deploy an existing project" page (5 Nov 2026), raw page |
| Workers Builds connects GitHub and GitLab repositories | Workers Builds page (28 Oct 2026). It also lists Cloudflare's own Artifacts, which the post leaves out |
| `cf` 1.0 released 8 December 2026, called the recommended default CLI for all Cloudflare projects; `cf deploy ./dist` creates an assets-only Worker; `cloudflare.config.ts`; `cf migrate` | Workers changelog entries of 17 Nov and 8 Dec 2026, and the `cf` docs (8 and 9 Dec 2026), raw pages |
| A Wrangler project keeps using Wrangler until it is migrated | "cf for Wrangler users" (8 Dec 2026) |
| Static file requests are free and unlimited on Workers and on Pages | Workers pricing (21 Dec 2026), static assets billing page (12 Nov 2026), Pages Functions pricing (3 Dec 2026) |
| No charge for bandwidth on Workers | Workers pricing. No such sentence was found for Pages, so the post says it for Workers only |
| Free: 100,000 requests a day, 10 ms CPU. Paid: from $5 a month per account, 10 million requests then $0.30 per million, 30 million CPU ms then $0.02 per million | Workers pricing. "$0/mo" is printed on https://www.cloudflare.com/plans/developer-platform/ |
| Pages Functions are billed as Workers requests and share the free daily limit | Pages Functions pricing |
| Example: 15 million requests, 12 million static, total $5.00 | Workers pricing, "Example 2" |
| 20,000 files Free, 100,000 Paid, 25 MiB a file (Workers). Pages: 20,000 Free, 100,000 on paid plans such as Pro and Business with `PAGES_WRANGLER_MAJOR_VERSION=4` | Workers limits (17 Dec 2026), Pages limits (28 Nov 2026) |
| Pages Free: 500 builds a month, 100 custom domains per project. Workers Builds Free: 3,000 build minutes a month. 20-minute build timeout on both | Pages limits, Workers Builds limits (28 Oct 2026) |
| `run_worker_first` requests always run the Worker; on the Free plan they get a 429 once the limit is passed; the limit resets at midnight UTC | Static assets billing page, Workers limits |
| With Workers Caching on, cached requests are billed like requests that run code, static files included | Workers pricing, footnote 4 |
| Workers custom domains need an active Cloudflare zone; Workers supports no domain whose nameservers aren't at Cloudflare | Workers custom domains page (21 Dec 2026), migration guide |
| Pages: a subdomain can use a CNAME at another DNS provider; the apex domain needs Cloudflare nameservers | Pages custom domains page (16 Dec 2026), raw page |
| Once a Pages project has Functions, all requests invoke them unless `_routes.json` excludes the path | Pages Functions routing page |
| Workers serves a matching file first; `run_worker_first`; `/api/*` doesn't match `/api` | Migration guide |
| `.assetsignore`; `ASSETS` binding; build variable names; Cache Rules; port 8788 to 8787; custom domain steps and "possible interruption"; "often straightforward"; `wrangler setup`; AI prompt | Migration guide |
| Scheduled jobs (Cron Triggers), queue consumers, containers, Workers Logs and gradual deployments are Workers-only; Durable Objects and Workflows need a separate Worker on Pages; Early Hints and branch controls differ | Compatibility matrix and footnotes in the migration guide |
| `_headers`: 100 rules; `_redirects`: 2,000 static plus 100 dynamic | Workers limits, Pages limits, Workers redirects page |
| Pages applies header rules in file order; Workers evaluates them in UTF-8 byte order of the pattern | Pages headers page and Workers headers page (16 Dec 2026), raw pages. Both say it in plain words |
| Astro static needs no adapter, `@astrojs/cloudflare` for server rendering; `@sveltejs/adapter-cloudflare`; `@cloudflare/next-on-pages` replaced by vinext or OpenNext; vinext recommended and in beta; Remix v2 to React Router v7 | Astro, SvelteKit and Next.js guides on Workers, migration guide framework table |
| 24 November 2025: "We are not sunsetting Pages."; Pages features become Workers features; automatic move planned once it can be done without breaking sites | Hacker News comment 46037452 by kentonv, read through the Hacker News API |
| 6 October 2026: no forced manual migration; automatic migration or continued support | Hacker News comment 49973858 by kentonv |
| May 2025: banner on the Pages docs recommends Workers for new projects (removed in September 2025). August 2026: a note "Start new projects with Workers" added to the Pages docs. Current wording since 28 November 2026 | Commit history of the cloudflare-docs repository on GitHub (commits of 9 May 2025, 15 Sep 2025, 21 Aug 2026 and 28 Nov 2026), read through the GitHub API |
| Projects on the Pages v2 build image are moved to v3 on 23 February 2027 (v1 was moved on 15 September 2026) | Pages build image page, raw page |
| With Workers Cache on, every request to the Worker is billed at the request rate, static files included; CPU time only when the Worker runs | Workers Cache page, billing table, raw page. The pricing page footnote says less; the Cache page is the fuller source |
| What the features are: Cron Triggers, queue consumers, Containers (Workers Paid plan), Durable Objects, Workflows, Workers Logs, gradual deployments, Early Hints, Cache Rules | Each product's own docs page, opening lines, raw pages |
| `compatibility_date`: opt into runtime changes up to that date; set it to the current date for a new project | Compatibility dates page |
| Wrangler reads `wrangler.toml` too; Cloudflare recommends `wrangler.jsonc` for new projects | Wrangler configuration page |
| Workers Builds fails if `name` in the config doesn't match the Worker's name in the dashboard | Workers Builds page, caution box |
| Wrangler asks for confirmation before it writes a detected config | "Deploy an existing project" page |
| `ASSETS` binding is only valid with a script; on a files-only config the deploy fails ("Cannot use assets with a binding in an assets-only Worker") | Migration guide, and a Wrangler 4.160.0 dry run by an audit agent |
| `run_worker_first` does not limit where the Worker runs; `_routes.json` is uploaded as a file unless removed or ignored; `wrangler setup` refuses to run while a Pages config is present; `.assetsignore` goes in the assets folder | Migration guide |
| A domain has to be added in the Pages dashboard before the CNAME is created, or it fails (522) | Pages custom domains page |
| Pages framework guides still exist and open with the advice to start on Workers; Remix 3 has its own Workers guide | Pages framework guides page (30 Nov 2026), Workers framework guides index |
| Cloudflare's network is in more than 330 cities | Cloudflare press kit page ("330+ cities", and "more than 330 cities in over 125 countries") and Cloudflare's network page ("348 cities"), both read 21 December 2026 |
| The dashboard's create screen under "Workers & Pages" offers Workers options and has a line below them: "Need to use the legacy Pages workflow? Continue to Pages". The link opens a Pages setup page ("Get started with Pages") with two choices: import a Git repository, or drag and drop files | Seen in the Cloudflare dashboard, Nikola's account, 21 December 2026 |
| Adding a domain to a Worker in the dashboard: a window "Connect your Worker to a domain in your account" that lists the account's domains (and a "Purchase Domain" button), with no field for an outside domain. Adding one to a Pages project: a field for "a registered domain or subdomain you own", then a "Configure DNS" step | Seen in the Cloudflare dashboard, same account and day |
| The dashboard's "Workers plans" page shows the same numbers as the docs: Free $0, 100,000 requests a day, 10 ms CPU per request; Paid $5 a month plus usage, 10 million requests included, then $0.30 per million, $0.02 per million CPU ms; Containers "Not available" on Free | Seen in the Cloudflare dashboard, same account and day |
| A Worker's settings in the dashboard have "Builds > Git repository > Connect", and under "Trigger events" both "Cron triggers" and "Queues" consumers | Seen in the Cloudflare dashboard, same account and day |

### Left out because it could not be confirmed

- The exact day in September 2024 for the static assets beta. Two agents gave 26 September, from a Cloudflare blog post that Claude did not read; the April 2025 post gives the month, and the post only says the month.
- When the "start with Workers" note was first added to the Pages docs. The post only says what the docs show in December 2026.
- Pro and Business plan prices.
- Whether a Workers custom domain works on a CNAME (partial) zone. That setup keeps DNS with another provider and is only for Business and Enterprise plans. The post follows the migration guide, which says Workers supports no domain whose nameservers aren't at Cloudflare.
- Whether accounts on the free plan can turn on Workers Cache.
- What happens to the old `pages.dev` address after a move.
- Whether Workers Paid alone gives Pages the 100,000-file limit.
- Workers guides for Hugo, Jekyll, Eleventy and similar tools. The Workers guide list has none, so the post names no static site generator except Astro.
- The Nuxt preset. The Nuxt guide and the migration guide name it differently, so Nuxt is not in the post.
- Whether `cf` can deploy Pages projects. Its Wrangler-to-`cf` reference page has no Pages rows.
- Reddit, Stack Overflow and Cloudflare's community forum. The tools could not open them, so the questions people ask come from Hacker News and GitHub only.
- Google's "People also ask" box was not available. The FAQ questions come from the keyword list and from Hacker News threads.
- Numbers on other websites (flaviocopes.com, Render, dev.to and so on) were not checked. They were only used to see what those pages cover.

## 8. Before publishing

1. Nikola reads the post (dev server, `/blog/cloudflare-pages-vs-workers/`) and decides the open points in section 4.
2. ~~Create the images (section 5).~~ Done on 21 December 2026: hero and Images B and C are in `public/img/blog/cloudflare-pages-vs-workers/`, and the navy placeholder hero is replaced.
3. ~~Copy the draft to `app/data/blog/cloudflare-pages-vs-workers/index.mdx` with the settings from section 2.~~ Done on 21 December 2026. Both `IMAGE` comments are now real images. Earlier note: replace the two `IMAGE` comments with the real images.
4. ~~Add the source links.~~ Done. The links from our other pages and the "Latest Blog Posts" card are done too (section 6).
5. Dates are set to 21 December 2026, 17 minutes, 3,547 words. **Change all of them if the post goes live on a later day or the text changes.**
6. Check the prices and limits again on the day of publishing. Cloudflare's pricing page was last changed on 21 December 2026, the day of this research.
7. Build, then check the page on phone and desktop, the tables on a narrow screen, the link preview and the schema. Do not build while the dev server runs.
8. If the post goes live more than a month after 21 December 2026, read the Pages docs home, the Workers pricing page and both changelogs again first.

## 9. Audit log

**21 December 2026, research.** Four research agents, one file each: status and roadmap, pricing and limits, setup and migration, competing pages and questions. Their fetch tool returns summaries of pages, so every quote and number in their files had to be read again in the page's own text.

**21 December 2026, audit by Claude.** More than 40 Cloudflare pages were downloaded as raw text and read, plus Cloudflare's plans page, its trademark page, two Hacker News threads and the user profile of the person quoted.

What the audit confirmed: the recommendation wording, the April 2025 blog statements, the whole migration guide with its matrix and nine footnotes, all prices and limits used in the post, the Pages changelog entries, the custom domain rules on both products, and both Hacker News statements.

What the audit corrected or added:

- **The `cf` command.** The agent reported it as a release candidate and advised against writing about it. The changelog shows version 1.0 as generally available since 8 December 2026. The post now covers it in its own short section.
- **Header rule order.** The agent marked the difference between Pages and Workers as unconfirmed. Both pages state it plainly, so it went into the list of changes.
- **Domains.** Added that Pages only allows outside DNS for subdomains, not for the main domain. Several pages that rank get this wrong or leave it out.
- **"$0".** The agent could not find a printed price for the free plan. It is on the plans page.
- **"Pages deprecated in April 2025".** Claimed by two ranking articles. Not supported by anything Cloudflare has published that we read.
- **Not used:** a pull request for automatic migration that was closed unmerged on 1 December 2026 (reported by an agent, not checked), and all third-party numbers.

Nothing in the post was tested on a live Cloudflare account. The config file passed a Wrangler dry run.

**21 December 2026, second audit, after the post file was created.** Four Opus agents, one part each: status and dates, prices and limits, setup and migration, writing and SEO. Claude then checked each of their findings in the page's own text before changing the post.

No claim in the post was wrong. The three fact-checking agents marked 17 lines as imprecise (2 on prices, 10 on setup and migration, 5 on status and dates), and the editor listed wording and structure changes. All 17 are corrected except one: the note that Business and Enterprise plans have a DNS setup that might make Workers usable without Cloudflare nameservers, which could not be confirmed (section 7). The main changes:

- **Workers Cache billing.** The post said cached requests are billed. The Workers Cache page says every request to that Worker is billed, static files included.
- **The `ASSETS` binding.** Adding it to a files-only site makes the deploy fail. The post now says so.
- **`_routes.json` and `run_worker_first`.** The second is not a full replacement for the first, and `_routes.json` gets published as a file if it stays in the folder. Both are in the list now.
- **The docs timeline.** The post dated the recommendation in the Pages docs to December 2026. The docs repository shows a banner in May 2025 and a note since August 2026.
- **Newer and stronger statements.** Added the November 2025 comment ("We are not sunsetting Pages.") and the October 2026 one.
- **`compatibility_date`, `wrangler setup`, `.assetsignore`, Workers Builds.** Each had a detail missing that a reader would trip over (what the date does, when setup refuses to run, where the ignore file goes, the name that has to match).
- **Queues.** Pages can put work on a queue; only picking it up is Workers-only.
- **Frameworks.** Pages guides still exist. The Remix line now says it is about Remix v2.
- **Prices.** The worked example now includes the 7 ms of CPU time it depends on. The file limit is per deployment. The Pages 100,000-file limit names the plans the docs name.
- **Plain language.** DNS, subdomain, nameservers, CNAME, binding, Cache Rules, Early Hints, single-page app, CPU time and the seven Workers features are now explained where they first matter. Wrangler is introduced before its first command.
- **Search.** The pricing heading now has the word "pricing". The frameworks and custom-domain headings name both products. The meta description says "which one to use" and that static sites are free. `wrangler.toml` is mentioned.
- **Structure.** The frameworks section moved up, to sit with the how-to. The auto-migration answer no longer repeats the timeline.
- **Added:** the one dated change in the Pages docs (build image v2 to v3 on 23 February 2027), a sixth internal link, and three Hacker News source links.

Kept as it was: the verdict, the "No." answer with the dated timeline, the config example, the two cases where static files aren't free, the ten-item list format, and the ending.

Checked in the browser after the fixes: no console errors, three tables fit a 375 px screen, 11 outside links open in a new tab, no image comment shows in the text.

**21 December 2026, third audit, by Claude alone.** Read the whole post line by line and checked every factual line against the saved copy of Cloudflare's page for it (no agents this time). No claim was wrong. Nine lines said a little more than the source does, and are corrected:

- **"Deprecated" search.** The post said the word isn't used for Pages "anywhere in Cloudflare's docs". What was actually searched is the full text of the Pages docs (the word appears three times: twice for a build image version, once for a command option) and the Pages changelog. The post now says that.
- **Bandwidth.** The "no extra charge for bandwidth" sentence on the pricing page sits in the paragraph about the paid plan. The post now says "the paid plan".
- **Framework guides and Wrangler.** The post said "most" framework guides are written for Wrangler. Of 18 Workers guides saved, 8 mention Wrangler. The post now names the two that were checked, Astro and SvelteKit.
- **Pages framework guides.** The post said they "open with the advice" to use Workers. The Pages guides for Astro and SvelteKit now simply send the reader to the Workers guide, and the Pages guide for Next.js recommends vinext on Workers for full-stack apps. The post says that instead.
- **Containers.** "For work that doesn't fit in a Worker" was Claude's wording. Cloudflare's description says resource-intensive workloads. Now "meant for heavy work".
- **Workers Logs.** Dropped "and errors": the page describes logs, and sends error grouping to another product.
- **"Since 2024, Workers can also serve a whole website."** Now "serve a website's files for free", which is what the April 2025 post says was new.
- **Pages 100,000-file limit.** "Turn it on in the project settings" is now "with a variable in the project settings".
- **Paragraph order in the difference section.** Pages is explained first, then Workers, to match the opening sentence. The second "For years" is gone.

Added two facts from pages already saved: Cloudflare recommends a custom domain over `workers.dev` for a production site (`workers.dev` routing page), and Wrangler can replace the existing DNS record when it adds a custom domain (migration guide).

Count after this round: 3,444 words, 17 minutes. Browser check after the fixes: no console errors, three tables, links open in a new tab.

**21 December 2026, fourth audit, by Claude, with the Cloudflare dashboard.** Nikola gave access to his logged-in dashboard. Claude opened five screens and read them, changed nothing, and closed the tab.

What the dashboard confirmed: the "Workers & Pages" name and place in the menu; that new Pages projects can still be created; the Free and Paid plan numbers; that a Worker's custom domain is picked from the account's domains; that Workers Builds connects a Git repository; that cron triggers and queue consumers are Worker settings.

What it added to the post:

- **The dashboard calls the Pages setup "legacy".** The create screen has the line "Need to use the legacy Pages workflow? Continue to Pages". No page we read had this. It is now a paragraph in "Is Cloudflare Pages deprecated?", with screenshot D. The answer to the heading stays "No": there is still no deprecation notice and no end date.
- **The domain difference, shown.** One short paragraph and screenshot E in "Should you move from Pages to Workers?".
- The intro now says the facts were checked against the dashboard too.

Three more lines of the migration list were read again in the guide (the 404 behaviour, the `functions` build command, the `ASSETS` note) and match. No other text changed in this round.

Count after this round: 3,539 words, 17 minutes. Browser check: no console errors, both screenshots load at 1600 wide, no sideways scroll.

**21 December 2026, images A, B and C.** Nikola asked for the same approach as the AI post: find images online, feed them to ChatGPT, make the missing images. The search and its results are in section 5 ("Images A, B and C: made"). Three images were made in his ChatGPT account and placed: the hero, a network map picture (Image B, changed from the plan) and the migration picture (Image C). A fourth, the hero with Cloudflare's logo on a card, was made as a variant; Nikola decided not to use the logo, and the variant was deleted.

Text changes in the post: one sentence added before Image B ("Cloudflare's network is in more than 330 cities."), the hero alt text rewritten to match the picture, and the two image comments replaced by the images. Image C sits after the ten-item list, not in the middle of the section, so it does not split the domain paragraph from the list.

Count after this round: 3,547 words, 17 minutes. Browser check: no console errors, all five images answer 200 and load (the four content images at 1600 wide), every image has alt text, no image comment shows in the text, no sideways scroll, and the hero is not clipped on the blog list card.

**21 December 2026, links and publishing.** Three older posts link to the post and it is first in the "Latest Blog Posts" card (section 6). The production build passed (109 pages) and the post was pushed to `main`.
