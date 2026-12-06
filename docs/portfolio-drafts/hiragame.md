# Hiragame case study: draft for review

Draft of a new portfolio single page at `/portfolio/hiragame/`. It follows the same shape as the existing case studies in `app/data/portfolio/caseStudies.ts`:

- a portfolio card;
- SEO fields;
- a hero;
- three text and image sections (ABOUT, REQUIREMENTS, HOW WE DID IT, ending with a **Tech:** line);
- one full-page image;
- two related projects.

The page template (`app/(pages)/portfolio/[slug]/page.tsx`) renders all of it. Nothing is built yet.

Facts are as of 6 Dec 2026. Each one is checked against the live site or the Hiragame repo; the sources are listed at the end.

---

## The link (why this page exists)

|             |                                                             |
| ----------- | ----------------------------------------------------------- |
| Anchor text | **Practice hiragana for free**                              |
| URL         | `https://hiragame.com/` (site root)                         |
| rel         | `noopener` only, **no `nofollow`**, so the link is followed |
| Where       | ABOUT HIRAGAME, end of the first paragraph                  |

```html
<a href="https://hiragame.com/" target="_blank" rel="noopener">
  Practice hiragana for free
</a>
```

The other case studies link to their clients with `rel="noopener nofollow"`. This one deliberately leaves `nofollow` out. It's the only link to hiragame.com on the page.

---

## 1. Portfolio card

Shown on `/portfolio/` and under "More Projects" on other case studies.

| Field    | Value                                                                                                                                     |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| slug     | `hiragame`                                                                                                                                |
| title    | `Hiragame`                                                                                                                                |
| text     | Hiragame is a free hiragana practice app: learners choose any set of characters and drill them without limits, with audio and no sign-up. |
| href     | `/portfolio/hiragame/`                                                                                                                    |
| image    | `/img/portfolio/hiragame-thumb.jpg`, **590 × 400** (same size as every other card)                                                        |
| Position | First in `portfolioCards` (newest project)                                                                                                |

---

## 2. SEO

| Field                        | Value                                                                                                                                                                                     |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| title                        | `Hiragame case study - Hiragana practice app in Svelte - Web Redone`                                                                                                                      |
| description                  | `Case study for Hiragame, our free hiragana practice app: Svelte and TypeScript, generated audio, static content pages in English and French, hosted on Cloudflare.` (154 characters)     |
| heading (H1 in hero)         | `Hiragame`                                                                                                                                                                                |
| datePublished / dateModified | The day the page goes live                                                                                                                                                                |
| seo.image (og:image)         | The hero image, as an absolute URL: `https://webredone.com/img/portfolio/hiragame/hiragame-hero.webp`, 1920 × 800, `image/webp`, caption `Hiragame hiragana practice app - webredone.com` |
| Breadcrumbs                  | Home › Portfolio › Hiragame (automatic)                                                                                                                                                   |

---

## 3. Hero

- **Image:** `/img/portfolio/hiragame/hiragame-hero.webp`, **1920 × 800**. Beach Front's hero is that size; NuLife's is 1920 × 860.
- **Content idea:** the app's home screen (the hiragana chart with a few rows selected) next to a practice question, on Hiragame's own background. The H1 "Hiragame" sits centred on top, so keep the middle calm.

---

## 4. Section 1: ABOUT HIRAGAME

Layout: silver background, text left, image right (`reverse: false`, `silver: true`).

**Text (HTML):**

```html
<p>
  Hiragame is a free hiragana practice app, and one of our own products.
  Learners pick the characters they're studying, from a single row to all 107,
  and practice them for as long as they like: no lessons to unlock, no daily
  limit and no account.
  <a href="https://hiragame.com/" target="_blank" rel="noopener">
    Practice hiragana for free
  </a>
</p>
<p>
  The app is built for beginners learning to read Japanese. It covers the
  complete hiragana set (46 basic characters, 25 voiced characters and 36
  combinations), plus 400 beginner words spelled only with the characters the
  learner has selected.
</p>
<p>
  Hiragame complements Japanese courses rather than replacing them. It focuses
  on one skill, reading the kana fluently, and gives learners unlimited practice
  alongside any course or app they use.
</p>
```

**Image:** `/img/portfolio/hiragame/hiragame-1.jpg`, 857 px wide (the other section images are 857 wide, any height). The home screen with the chart and the three practice modes. Source: Product Hunt gallery `gallery-2-characters.png` or a fresh screenshot.
**Alt:** `Webredone web design & development - Hiragame hiragana practice app home screen`

---

## 5. Section 2: REQUIREMENTS

Layout: white background, image left, text right (`reverse: true`, `silver: false`).

**Text (HTML):**

```html
<p>
  The brief was simple: practice that never runs out. Any mix of characters, as
  many questions as you want, on a phone, with nothing to sign up for.
</p>
<p>
  Recognising a character once isn't the same as reading it, so the app had to
  practice it from several sides: matching hiragana and romaji both ways,
  hearing a sound and picking the character, and typing the reading. The
  characters people miss should come back until they stick, and look-alikes like
  ぬ and め should be practiced on purpose.
</p>
<p>
  Single characters aren't enough either. Learners needed real words they can
  already read, spelled only with the characters they've picked so far.
</p>
<p>
  And an app alone doesn't get found. Hiragame needed content pages that answer
  the questions beginners search for, with sources, in more than one language,
  and that lead straight into practice.
</p>
```

**Image:** `/img/portfolio/hiragame/hiragame-2.gif` (or `.jpg`), 857 px wide. A short screen recording of a practice round: answer, check, a missed character coming back. A GIF works like the NuLife, Zakuvavanje and DreamHost ones (the template skips image optimisation for `.gif`). Still fallback: `gallery-3-modes.png`.
**Alt:** `Webredone web design & development - Hiragame practice modes: Mixed, Listen and Type`

---

## 6. Section 3: HOW WE DID IT

Layout: silver background, text left, image right (`reverse: false`, `silver: true`).

**Text (HTML):**

```html
<p>
  The app is built with Svelte 5 and TypeScript on Vite. There's no account and
  no server database: the learner's selection, settings and mistakes are saved
  in the browser on their own device. Hiragame can be added to the home screen
  and opened like an app.
</p>
<p>
  Practice adapts to the learner. Anything the learner gets wrong is queued to
  reappear shortly after, and only leaves the Mistakes list after three unaided
  correct answers in a row. Correct answers are scheduled for spaced review at
  growing intervals, from one day up to 30 days. In Mixed mode with single
  characters, the wrong choices favour characters the learner has confused
  before, then look-alikes. Typing accepts the common romaji spellings (shi or
  si, tsu or tu), and n or nn for ん.
</p>
<p>
  The audio for all 107 characters and the 400 beginner words was generated
  locally with the VOICEVOX Nemo voice and ships with the app as plain files.
  Listening needs no speech service, account or API call. The words come from
  the JMdict dictionary and the example sentences from native speakers on
  Tatoeba, each credited on the site with its licence.
</p>
<p>
  The content pages (a hiragana chart with audio, beginner words and sentences,
  a usage guide and articles) are static HTML generated at build time from the
  same design tokens as the app. They're readable without JavaScript, available
  in English and French, and their buttons open the app with the right rows
  already selected.
</p>
<p>
  Hiragame runs on Cloudflare Workers. Every change goes through GitHub Actions:
  type checks, unit tests and Playwright browser tests, then deployment and a
  check of the live site, with a rollback workflow ready. On PageSpeed Insights
  the homepage scores 100 for Performance, Accessibility, Best Practices and SEO
  on mobile, with the main content painted in 0.9 s.
</p>
<p>
  <strong>Tech:</strong>
  Svelte 5, TypeScript, Vite, Cloudflare Workers, Paraglide JS, Playwright,
  VOICEVOX Nemo
</p>
```

**Images (1 or 2; DreamHost uses two):**

- `/img/portfolio/hiragame/hiragame-3.jpg`, 857 px wide: the Words mode with a picture. Source: `gallery-4-words.png`. Alt: `Webredone web design & development - Hiragame beginner words with pictures and audio`
- Optional `/img/portfolio/hiragame/hiragame-4.jpg`: the PageSpeed result (100 / 100 / 100 / 100). Alt: `Webredone web design & development - Hiragame PageSpeed Insights scores`

---

## 7. More images (full-width, after the sections)

One tall image, as on the other case studies (Zakuvavanje's is 1920 × 2034; the template renders it 1000 px wide).

- `/img/portfolio/hiragame/hiragame-more.jpg`, about **1000–1920 wide, tall**. Idea: a full-page screenshot of the hiragame.com homepage, or a collage of the app on a phone (practice, Mistakes, chart).
- Alt: `Web Redone case study full image - 0` (the same pattern as the others).

---

## 8. More Projects

`relatedSlugs: ['zakuvavanje', 'dreamhost']`. Zakuvavanje is another passion-driven project (a food blog), and DreamHost is a well-known name.

---

## 9. Images to prepare

All of them go in `public/img/portfolio/` (the card) and `public/img/portfolio/hiragame/` (the rest).

| File                                 | Size              | What                                         | Possible source                         |
| ------------------------------------ | ----------------- | -------------------------------------------- | --------------------------------------- |
| `hiragame-thumb.jpg`                 | 590 × 400         | Card: app screen or logo on brand background | crop of `gallery-1-cover.png`           |
| `hiragame/hiragame-hero.webp`        | 1920 × 800        | Hero, calm centre for the H1                 | new composition                         |
| `hiragame/hiragame-1.jpg`            | 857 wide          | Home screen with the chart                   | `gallery-2-characters.png`              |
| `hiragame/hiragame-2.gif`            | 857 wide          | Practice round recording                     | new recording, or `gallery-3-modes.png` |
| `hiragame/hiragame-3.jpg`            | 857 wide          | Words with pictures                          | `gallery-4-words.png`                   |
| `hiragame/hiragame-4.jpg` (optional) | 857 wide          | PageSpeed 100s                               | screenshot of the report below          |
| `hiragame/hiragame-more.jpg`         | ~1000+ wide, tall | Full-page homepage / phone collage           | new screenshot                          |

The Product Hunt gallery images (2540 × 1520) are in the Hiragame repo: `marketing/product-hunt/`. They were checked against the live app on 29 Nov 2026; the homepage has changed since (katakana teaser, look-alike section), so take fresh screenshots for anything showing the homepage.

---

## 10. Sources for every fact (checked 6 Dec 2026)

- **107 characters (46 + 25 + 36), 400 beginner words, the three modes, Mistakes, no lessons, limit or account:** hiragame.com homepage and `/guide/`.
- **Mistakes rules (returns a few questions later, leaves after three right in a row without help), review after 1, 3, 7, 14 and 30 days, wrong choices favour past confusions and then look-alikes:** `/guide/`.
- **Romaji spellings (si, tu…; n or nn for ん):** `/guide/`, "How readings are written".
- **Selection saved on the device; Add to Home Screen:** `/guide/`. **Browser storage:** `localStorage` / IndexedDB in `src/learningStore.ts`, `src/preferences.ts` and others. **Web app manifest:** `public/manifest.webmanifest`.
- **VOICEVOX Nemo, generated locally and bundled, no API call:** `/audio/credits`. **Words from JMdict (CC BY-SA 4.0):** `/vocabulary/credits`. **Sentences by native speakers on Tatoeba:** `/hiragana-sentences/`.
- **Content pages static, built at build time, no JavaScript:** Hiragame repo, `scripts/content-pages.ts` and the `hiragame-content` skill. **English and French:** `/fr/` and the Paraglide setup in `package.json`.
- **Stack:** Hiragame `package.json` (Svelte 5, Vite, TypeScript, Paraglide JS, Playwright, wrangler) and `wrangler.jsonc` (Cloudflare Workers with static assets).
- **CI/CD:** `.github/workflows/ci-cd.yml` (check, unit tests, build, Playwright, deploy, live verification) and `rollback.yml` (manual rollback).
- **PageSpeed:** mobile run on 6 Dec 2026, 23:21 CET, Lighthouse 13.6.0, emulated Moto G Power on slow 4G. Performance, Accessibility, Best Practices and SEO all 100; FCP and LCP 0.9 s, TBT 0 ms, CLS 0.001. Report: https://pagespeed.web.dev/analysis/https-hiragame-com/cnujs9vzn80nd6uigfikql?form_factor=mobile. Scores move between runs: re-run before publishing and keep the sentence only if it still holds. Re-run on 7 Dec 2026, 00:00 CET, before publishing: still 100 in all four, LCP 0.9 s (https://pagespeed.web.dev/analysis/https-hiragame-com/wnlpdt9on1o0i02ql5cmta?form_factor=mobile).

---

## 11. For you to decide

Settled (owner, 6 Dec 2026):

- "One of our own products" stays.
- The PageSpeed sentence stays. Before publishing, re-run PageSpeed Insights on hiragame.com (mobile) and keep the sentence only if all four scores are still 100; otherwise update the numbers.

1. **Title wording:** "Hiragana practice app in Svelte" puts the tech in the search title, like the others ("Custom WordPress Food Blog"). An alternative is `Hiragame case study - Free hiragana practice app - Web Redone`.
2. Kept out on purpose: personal story, katakana ("coming soon" would go stale), analytics, marketing and social accounts, anything about prices.
