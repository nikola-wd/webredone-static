# Blog draft: Svelte vs SvelteKit

- **Status:** draft for Nikola's review, audited once. Not published.
- **Prepared:** 2026-12-17
- **Future URL:** `/blog/svelte-vs-sveltekit/`
- **Background:** idea 3 in [the SEO audit](../seo-content-audit-2026-12-17.md)

## 1. What this post should do

| | |
|---|---|
| Main keyword | svelte vs sveltekit: 480 searches a month worldwide, 140 in the US, difficulty 1 |
| Also covers | sveltekit vs svelte (170 worldwide), svelte without sveltekit (50), "do I need SvelteKit" (no volume recorded) |
| Reader | A developer who knows some Svelte or React and has to pick a setup |
| What they want | A quick answer, the difference, and a rule for choosing |
| What we get | Qualified visits, a first modern JavaScript post since 2022, and support for the Hiragame case study |

Demand for "svelte vs sveltekit" fell from 590 to 320 a month between December 2025 and November 2026. This is a small, easy target, not a traffic machine.

### Who is on page 1 now (US, 17 December)

| # | Page | What it lacks |
|---|---|---|
| – | AI Overview (quotes Reddit, Okupter, arc.dev, Vercel and others) | First-hand results |
| 1 | Reddit thread, about 2 years old | Short opinions |
| 2, 7 | svelte.dev tutorial and docs | Says what SvelteKit does, not when to skip it |
| 3 | arc.dev, Sep 2026, updated Nov 2026, 4,400 words | Broad guide for hiring teams. Says a Svelte counter is 1 to 2 kB, shows no test |
| 4 | Okupter, 2023, updated Sep 2026, 1,060 words | Good summary, no test or real project |
| 5 | dev.to, 2024, edited Sep 2025 | Personal overview, older setup |
| 6 | YouTube (Syntax), 5 years old | Before SvelteKit 1.0 |
| 8 | sveltekit.io, Jan 2024 | Before Svelte 5. Says both sizes are almost the same, shows no test |
| 9 | Go Forum thread, 2025 | Only about Go backends |
| 10 | Prismic, 2023 | Before Svelte 5 |

### Our angle

We read the five articles on page 1 (arc.dev, Okupter, dev.to, sveltekit.io and Prismic). None shows a project built without SvelteKit, or a test behind its size figures. We can show both, and what it cost us:

1. **A real project:** Hiragame.
2. **The price:** the page system we had to write ourselves.
3. **A test:** the same component built both ways, with what the browser downloads.

## 2. Post settings

```yaml
slug: "svelte-vs-sveltekit"
title: "Svelte vs SvelteKit: Do You Need SvelteKit? - Web Redone"
metaDescription: "Svelte vs SvelteKit: what each one does, how much JavaScript SvelteKit adds, and what we had to write ourselves when we built an app without it."
heading: "Svelte vs SvelteKit: do you need SvelteKit? We built an app without it"
ogTitle: "Svelte vs SvelteKit: do you need SvelteKit? We built an app without it"
ogDescription: "Svelte vs SvelteKit: what each one does, how much JavaScript SvelteKit adds, and what we had to write ourselves when we built an app without it."
twitterTitle: ""
author: "Nikola"
headline: "Svelte vs SvelteKit: do you need SvelteKit? We built an app without it"
readingTime: "set at publishing"
wordCount: 0 # set at publishing
datePublished: "set at publishing"
dateModified: "set at publishing"
displayDate: "set at publishing"
image:
  url: "https://webredone.com/img/blog/svelte-vs-sveltekit/svelte-vs-sveltekit-webredone.jpg"
  local: "/img/blog/svelte-vs-sveltekit/svelte-vs-sveltekit-webredone.jpg"
  width: 1920
  height: 900
  type: "image/jpeg"
  caption: "A single Svelte component next to the same component inside a SvelteKit app"
```

## 3. The draft

<!-- draft:start -->

Svelte and SvelteKit get mixed up all the time. The names are almost the same, the docs are on the same website, and even the first command in the Svelte docs creates a SvelteKit project, so it's easy to think that you can't use one without the other.

The short version is this: Svelte is what you write your components in, and SvelteKit is a framework around it that adds pages, server rendering and data loading. You can use Svelte without SvelteKit, but not the other way around.

We know because that's how we built [Hiragame](/portfolio/hiragame/), our practice app for Japanese characters. It runs on Svelte 5 and Vite, without SvelteKit. In this article, we will explain the difference, show what we used instead, and go through the parts we had to write ourselves because of that decision. We also built the same component both ways and measured what the browser downloads, so we can talk about real numbers.

## Do you need SvelteKit to use Svelte?

No, you don't need SvelteKit to use Svelte. Svelte works on its own, and a build tool like Vite is all you need to run it and build it. That's enough for an app that lives on one page and has no server code of its own. For a site with many pages, content that has to rank on Google, or your own server code, we'd start with SvelteKit.

## Svelte vs SvelteKit: what is the difference?

Svelte is a compiler. You write components in `.svelte` files, and it turns them into JavaScript and CSS. It doesn't care which URL a component is on, or where its data comes from, because that's not its job.

SvelteKit is a framework built around Svelte, by the same team. It adds pages, data loading, server rendering (the HTML is ready before any JavaScript runs), and most of what you need to ship a whole website. It's similar to what Next.js is for React, or Nuxt for Vue. It also runs on Vite, so you get the same dev server and the same build tool in both cases.

<div className="my-10 overflow-x-auto" role="region" aria-label="Svelte with Vite compared to SvelteKit" tabIndex={0}>
  <table className="my-0 text-sm leading-normal md:text-base">
    <thead>
      <tr><th scope="col">What you get</th><th scope="col">Svelte with Vite</th><th scope="col">SvelteKit</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Components and state</strong></td><td>Yes</td><td>Yes, it's the same Svelte</td></tr>
      <tr><td><strong>Dev server and build</strong></td><td>Vite</td><td>Vite</td></tr>
      <tr><td><strong>Pages and URLs</strong></td><td>Separate HTML files or a routing library</td><td>Folders in <code>src/routes</code></td></tr>
      <tr><td><strong>HTML before JavaScript loads</strong></td><td>Only what you write in the HTML file, unless you set up server rendering yourself</td><td>The whole page, by default</td></tr>
      <tr><td><strong>Server code</strong></td><td>Bring your own backend</td><td>Built in</td></tr>
      <tr><td><strong>Hosting</strong></td><td>Any static host</td><td>An adapter for your host, or the static one for plain files</td></tr>
    </tbody>
  </table>
</div>

An adapter is a small plugin that prepares your SvelteKit app for the place it will run on. There are official ones for Vercel, Cloudflare, Netlify and Node servers, and one that creates plain static files.

## Hiragame, the app we built without SvelteKit

[Hiragame](https://hiragame.com/) is a free app for practicing hiragana and katakana. You pick the characters you're learning, and the app quizzes you. There's no login, and no database on a server, because the learner's selection, settings and mistakes are saved in the browser.

When we started, the whole app was one page. Today hiragana, katakana and writing each have their own, but the URL still doesn't change while you practice. In our case, there was almost nothing for a router to do, and nothing for a server. We only needed components and state, which is what Svelte is really good at.

This is the stack:

1. Svelte 5 and TypeScript
2. Vite, with the official Svelte plugin
3. Cloudflare Workers for hosting the static files

![Hiragame practice modes: Mixed, Listen and Type](/img/portfolio/hiragame/hiragame-2.jpg)

## Setting up Svelte with only Vite

Vite has a Svelte template, so the first part is a breeze. Create the project, go into its folder, and install the packages:

```bash
npm create vite@latest my-app -- --template svelte-ts
cd my-app
npm install
```

This gives you one page with one Svelte app on it. If you also want a normal home page, and the app on its own URL, you don't need a router, only one more HTML file. The template already has an `index.html`, a `src/main.ts` and a `vite.config.ts`, so replace their content with the code below. Only `practice/index.html` is a new file.

**index.html** is the home page. It's plain HTML, with no JavaScript at all:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Home</title>
  </head>
  <body>
    <h1>A plain HTML page</h1>
    <p>No JavaScript here. <a href="/practice/">Open the app</a></p>
  </body>
</html>
```

**practice/index.html** is the page with the app. It has an empty element and one script:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Practice</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

**src/main.ts** puts the Svelte component into that element. If you want to keep the styles from the template, leave its `import './app.css'` line in:

```ts
import { mount } from 'svelte';
import App from './App.svelte';

const target = document.getElementById('app');
if (!target) throw new Error('App mount element is missing.');

mount(App, { target });
```

**vite.config.ts** tells Vite about both pages:

```ts
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  input: {
    home: resolve(import.meta.dirname, 'index.html'),
    practice: resolve(import.meta.dirname, 'practice/index.html'),
  },
});
```

The `input` option at the top level needs Vite 8.2 or newer. In older versions, the same list goes under `build.rollupOptions.input`. Keep an eye on this one, because an older Vite won't complain, it will just skip your second page.

Run `npm run build`, and you get two HTML pages in the `dist` folder. The home page loads zero JavaScript, and the app is loaded only on `/practice/`. You can upload that folder to any static host.

### What about routing?

Separate HTML files work well when the pages don't share much, because every link is a normal page load and the browser takes care of the rest. It's different if you're building something like a dashboard, where you move between many screens and parts of the page stay in place.

Svelte doesn't come with a router, and its docs say that in most cases you will probably need to choose a routing library. There are a few made by the community, but the official one is SvelteKit. If you ask us, once you need a router, it's time to go with SvelteKit.

## What we had to write ourselves

If you're thinking about skipping SvelteKit, this is the part we'd like you to read first, because we ended up writing a few things that it already has.

Hiragame started as one page, but six days after the first commit we were already adding content pages: a hiragana chart, a word list and articles. Today there are 67 URLs in the sitemap, in English and French. To make that work, we wrote our own Vite plugin. It's 424 lines long, and these are its main jobs:

1. Turns a folder into a URL, both in development and in the build
2. Adds the shared header and footer to every page
3. Shows our 404 page in development, the same way the host does
4. Creates the sitemap
5. Connects the English and French versions of a page for search engines (hreflang links)

The first two come with SvelteKit out of the box, and so does the 404 page, although a static build needs one extra setting for it. The sitemap and the hreflang links are something you'd write yourself there too.

{/* IMAGE B goes here */}

The other thing we had to take care of was the back button. On a phone, people swipe back to close a popup, and if you don't handle that, they leave the page instead. We wrote a small file (95 lines) that adds each open screen or popup to the browser history, so going back closes the last one. SvelteKit has a feature for this as well, and it's called shallow routing.

We did think about using a framework for the content pages. The plan was to start with a small build step, and move to Astro once the blog had more than a handful of posts. The blog now has 18 posts in each language, and we're still on our own plugin. It does the job, but it wasn't free. The first version had 85 lines, and that's the part SvelteKit would have given us from the start. It grew the most when we added French, and we'd have to take care of most of that in SvelteKit too.

## How much JavaScript does SvelteKit add?

We were curious about this one, so we tested it. We took one component, a heading and a button that counts clicks, and built it in both setups. The component file was exactly the same:

```svelte
<script lang="ts">
  let count = $state(0);
</script>

<h1>Same component, two setups</h1>
<button onclick={() => count++}>Clicked {count} times</button>
```

`$state` is how Svelte 5 marks a value that updates the page when it changes. This is what the browser downloaded:

<div className="my-10 overflow-x-auto" role="region" aria-label="JavaScript size of the same component in both setups" tabIndex={0}>
  <table className="my-0 text-sm leading-normal md:text-base">
    <thead>
      <tr><th scope="col">Setup</th><th scope="col">JS files</th><th scope="col">JS size (gzip)</th><th scope="col">With JavaScript turned off</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Svelte with Vite</strong></td><td>1</td><td>11.4&nbsp;kB</td><td>An empty page</td></tr>
      <tr><td><strong>SvelteKit, static build</strong></td><td>10</td><td>32.7&nbsp;kB</td><td>The heading and the button</td></tr>
      <tr><td><strong>SvelteKit, static build with <code className="whitespace-nowrap">csr = false</code></strong></td><td>0</td><td>0&nbsp;kB</td><td>The heading and the button</td></tr>
    </tbody>
  </table>
</div>

We used Svelte 5.61.1, Vite 8.4.4 and SvelteKit 3.5.3, with the minimal SvelteKit template and the static adapter. We removed the demo content and the favicon from both projects. A static build means that the HTML is created once, during the build, which is also called prerendering.

The last row needs an explanation. `csr = false` is a setting in the `+page.ts` file that tells SvelteKit not to send any JavaScript for that page. The button is there, but it never counts, even with JavaScript turned on. It's great for an article, and useless for an app.

If you've read that a Svelte counter is only 1 or 2 kB, that's the component without the rest. Ours compiles to 587 bytes, but the browser also needs the part of Svelte that runs it.

So, SvelteKit added about 21 kB, mostly for things this small page doesn't need, like the router. The good thing is that you pay for it only once. When we added a second page, with just a heading and one sentence, and clicked on a link to it, the browser downloaded only 156 bytes of new JavaScript. A real page would need more than that, but those 21 kB don't repeat. The number of files is not something to worry about either, because one setting (`bundleStrategy: 'single'`) puts everything in one file, and the size stays about the same.

That's a lot for one button, but not for a real app. The practice page on Hiragame loads around 154 kB of JavaScript (gzip) before you click on anything, so another 21 kB would be about 14% more, and we wouldn't skip SvelteKit because of that.

## What about SEO?

For a page that people should find on Google, the last column in the table above matters more than the 21 kB. Svelte with Vite sends an empty page and fills it in when the JavaScript loads, while SvelteKit sends the finished HTML first.

{/* IMAGE C goes here */}

Google can run JavaScript, but its own docs still call server-side or pre-rendering "a great idea", because it makes your website faster for users and crawlers, and because not all bots can run JavaScript.

That's why we put all of the text that should rank directly in the HTML. On Hiragame, the practice app starts as an empty element, but the chart, the word list and the articles are HTML pages that you can read without JavaScript. It's the same reason we use React carefully [in WordPress themes](/blog/use-react-in-a-wordpress-theme/). If you build a whole website with only Svelte and Vite, and all of the text is inside components, you'd have to solve this yourself, while SvelteKit does it out of the box.

## When is Svelte with Vite enough, and when do you need SvelteKit?

We'd use **Svelte with Vite** for:

- a calculator, a form or a widget that goes into an existing website
- an app on one page that saves its data in the browser, or talks to an API you already have
- interactive parts of pages that come from WordPress, Laravel, Rails or another backend

We'd use **SvelteKit** for:

- a website with many pages, a blog or a shop
- pages that need to rank on Google, if Svelte is what creates them
- logins, forms and other server code
- a dashboard with lots of screens
- a component library you want to publish, because SvelteKit can set up the packaging for you

If you're not sure, we'd go with SvelteKit. That's what the Svelte team recommends too, and you can leave most of the parts you don't need for later. The one you can't ignore is server rendering, and we'll get to that below. This command starts a new project:

```bash
npx sv create my-app
```

### Can you use Svelte in WordPress?

Very much so, and it's a good example of a project where you don't need SvelteKit. WordPress already takes care of the pages, the URLs and the HTML. The theme prints an empty element, and your script mounts the component into it, the same way as in **main.ts** above.

We've been doing the same thing with React for years. If you want to see how the script gets into the theme, read our article about [how to embed React components in WordPress](/blog/embed-react-components-in-wordpress-websites/). The tools in it are from 2022, but the idea is the same.

## Can you move from Svelte to SvelteKit later?

Yes. Our small test component worked in both setups without a single change, so most of the work is in everything around the components. The pages move into `src/routes`, `index.html` becomes `src/app.html`, **main.ts** goes away, the `public` folder is called `static`, and the SvelteKit plugin replaces the Svelte one in the Vite config.

Keep in mind that SvelteKit 3 came out on October 1, 2026. It works only with Svelte 5, and its configuration now lives in the Vite config file. Many articles on this topic are older than that, so check the date before you copy any code.

What you do need to watch for is code that expects a browser, because SvelteKit runs your components on the server first, or during the build. We tried it with a component that reads `localStorage` directly in its script, and our static build stopped with an error. On Node 24 it says "localStorage is not defined", and newer versions word it differently.

The fix is to read it in `onMount`, which runs only in the browser:

```svelte
<script lang="ts">
  import { onMount } from 'svelte';

  let name = $state('');

  onMount(() => {
    name = localStorage.getItem('name') ?? '';
  });
</script>

<p>Hello {name}</p>
```

You can also turn off server rendering for that one page. Put `export const ssr = false` in a `+page.ts` file next to it, not in the component. The page then starts empty, the same as with plain Vite. Hiragame keeps everything in the browser, so we'd have to check this carefully before moving it.

## Commonly asked questions

### Do you need SvelteKit if you already have a backend?

It depends on what the backend does. If WordPress, Laravel or Rails already prints your pages, use Svelte with Vite and mount the components into them. If your backend is only an API, and the front end has many pages, SvelteKit still makes sense. It can call any API, and you can ignore its server files.

### Can you use SvelteKit without a server?

Yes. If you use the static adapter and turn on prerendering, SvelteKit creates plain HTML, CSS and JavaScript files, and you can put them on any static host. You can't use server code such as form actions in that case. If your host can't find `/about`, set `trailingSlash` to `'always'`.

SvelteKit can also build a single-page app with server rendering turned off, but its docs warn that this hurts both speed and SEO.

### Should you learn Svelte or SvelteKit first?

We'd start with the Svelte basics, which are components, props and state. You can do that inside a SvelteKit project, and leave routing and data loading for later.

## And that's a wrap

If Hiragame were only the practice page, we'd build it the same way again, with Svelte and Vite. But the content pages came six days later, so if we were starting today, we'd go with SvelteKit and keep everything in one project. It wouldn't replace our whole plugin, but we'd have the pages, the shared layout and the finished HTML from the first day.

We hope this helps you decide what to use for your own project. If you have any questions, or need a team for your next [JavaScript project](/services/javascript-development/), feel free to [say hi](/contact-us/). We'll be more than happy to help.

<!-- draft:end -->

## 4. For Nikola to confirm

These lines speak for you. The facts behind them come from the code and the project docs, but the opinions are mine until you approve them.

| Line in the draft | Why it needs your yes |
|---|---|
| "if we were starting today, we'd go with SvelteKit and keep everything in one project" | The main conclusion of the post. Your docs only planned a move to Astro. If you don't agree, use the other ending below. |
| "there was almost nothing for a router to do, and nothing for a server" | True for the app, but your docs don't say why SvelteKit was skipped at the start |
| "once you need a router, it's time to go with SvelteKit" | Opinion |
| "we wouldn't skip SvelteKit because of that" (21 kB) | Opinion |
| "It does the job, but it wasn't free" | Opinion |
| Hiragame details: 424, 95 and 85 lines, 154 kB, the plan to move to Astro | True, but not public today |
| "We've been doing the same thing with React for years" | Based on the 2022 posts |

**The other ending,** if you'd still split it: "If we were starting Hiragame today, we'd build it the same way again. Our own plugin took some work, but it does only what we need, and every page is plain HTML. For a project where we know from the first day that there will be many pages, we'd go with SvelteKit."

**Left out:** the name of the translation library (Paraglide JS), because the case study doesn't mention it.

## 5. Images

Four images: three from Gemini and one existing screenshot. Numbers stay in an HTML table, because image generators get numbers wrong.

### Reference images to attach to every prompt

They are already in the repo, contain no text, and show the current WebRedone look:

1. `public/img/webredone-services-custom-javascript-development.jpg`
2. `public/img/webredone-services-custom-front-end-development.jpg`
3. `public/img/webredone-services-custom-wordpress-development.jpg`

**Export every image at 2K.** The default 16:9 size is about 1376 px wide, which is too small for the hero.

### Image A: hero

- **Where:** top of the post, blog list, "Latest Blog Posts" cards, link previews
- **File:** `svelte-vs-sveltekit-webredone.jpg`, cropped to 1920×900
- **Alt:** "A single Svelte component next to the same component inside a SvelteKit app"

```text
Attached are three reference images. Use them for style only: dark navy background, isometric 3D, blue glass and metal, soft glow, fine grid on the floor, yellow used only as the accent color. Do not copy their objects.

Draw one wide 16:9 scene with two groups, same camera angle, same light.

Left group: one small glowing yellow cube standing alone on a simple round blue glass platform. Nothing else around it.

Right group: the same yellow cube, identical in size and shape, sitting in the middle of a larger open structure made of blue glass. Around it are several empty rooms, joined by short glowing blue corridors, like a small building with the roof removed.

Leave clear empty space between the two groups. Keep both groups inside the middle 80% of the height and the middle 80% of the width, because all four edges will be cropped.

The two yellow cubes are the only yellow objects. No text, letters, numbers, logos, icons, people or watermarks.
```

### Image B: what we had to write ourselves

- **Where:** "What we had to write ourselves", after the numbered list
- **File:** `svelte-vite-custom-page-plugin.jpg`, 1536×1024
- **Alt:** "A small hand-built machine turning blank sheets into finished web pages"

```text
Use the three attached images for style only: dark navy background, isometric 3D, blue glass and metal, soft glow, fine grid on the floor, yellow used only as the accent color. Do not copy their objects.

Draw one 3:2 scene. In the center is a small machine that looks built by hand, with visible gears, pipes and bolts, made of blue metal and glass. A short conveyor belt runs through it from left to right.

On the left, three blank flat glass sheets wait on the belt. On the right, three finished sheets come out. Each finished sheet has the same simple layout: a bar at the top, a few plain blocks in the middle, a bar at the bottom.

One gear in the machine glows yellow. Nothing else is yellow.

No text, letters, numbers, logos, people or watermarks. The layout blocks must be plain shapes, not fake writing.
```

### Image C: what the browser gets first

- **Where:** "What about SEO?", after the first paragraph
- **File:** `svelte-empty-page-vs-sveltekit-finished-html.jpg`, 1536×1024
- **Alt:** "An empty browser window waiting for its content next to a browser window that is already filled"

```text
Use the three attached images for style only: dark navy background, isometric 3D, blue glass and metal, soft glow, fine grid on the floor, yellow used only as the accent color. Do not copy their objects.

Draw one 3:2 scene with two upright browser windows made of blue glass, side by side, same size, same angle, standing on the floor with clear space between them.

Left window: the frame is there, but the inside is completely empty and dark. In front of it, on the floor, lies a small pile of loose glass blocks that have not been placed yet.

Right window: the same frame, already filled with neatly placed glass blocks: one wide bar at the top, two medium blocks in the middle, and one small glowing yellow block near the bottom, like a button.

The yellow block in the right window is the only yellow object.

No text, letters, numbers, icons, logos, people or watermarks. The blocks must be plain shapes, not fake writing.
```

### Image D: existing screenshot

- **Where:** "Hiragame, the app we built without SvelteKit"
- **File:** `/img/portfolio/hiragame/hiragame-2.jpg` (already on the site)

### Check every generated image

- No letters, fake text, logos or generator mark in the corners
- Yellow is only where the prompt puts it
- Image A: the two cubes look the same, and nothing important is in the outer 10%
- Image A: at least 1920 px wide before cropping
- Still clear at 400 px wide
- JPEG under about 200 kB

Do not put the Svelte logo in a generated image. If you want the logo, add the official file by hand and follow the [Svelte branding rules](https://github.com/sveltejs/branding).

## 6. Links

### From this post to our pages

All of these are already in the draft.

| To | Where in the post |
|---|---|
| `/portfolio/hiragame/` | Intro |
| `/blog/use-react-in-a-wordpress-theme/` | What about SEO? |
| `/blog/embed-react-components-in-wordpress-websites/` | Can you use Svelte in WordPress? |
| `/services/javascript-development/` | Ending |
| `/contact-us/` | Ending |

**Left out on purpose:** the Theme Redone box and links. Theme Redone ships Svelte 3 and needs Node 14, so the Svelte 5 code from this post would not work there. Add them after the update.

### From our pages to this post

| From | Change |
|---|---|
| `/portfolio/hiragame/`, "How we did it" (`app/data/portfolio/caseStudies.ts`, HTML) | Change the first sentence to: `The app is built with Svelte 5 and TypeScript on Vite, and <a href='/blog/svelte-vs-sveltekit/'>without SvelteKit</a>.` |
| `/blog/embed-react-components-in-wordpress-websites/` | After the sentence that points to the previous article, before the Theme Redone box: "Prefer Svelte? Read about [using Svelte with and without SvelteKit](/blog/svelte-vs-sveltekit/)." |
| `/blog/use-react-in-a-wordpress-theme/` | The same sentence, after the last paragraph, before the Theme Redone box |
| About, Portfolio, Services and every case study | Add the post by hand to "Latest Blog Posts" in `app/components/Sections/LatestBlogPosts.tsx`, first in the list. Take out the oldest card (Embed React). |
| `/theme-redone/scss-and-js-compilation-bundling/` | Wait for the Theme Redone update |
| `/services/javascript-development/` | Its paragraphs are plain text and can't hold links today. Not worth a code change for one link. |

The blog list and the sitemap pick up the post automatically. The homepage has no list of posts, only a link to the blog.

### Links to sources inside the post

Not in the draft yet. Add them on publishing, on the words that make the claim:

| Claim | Link |
|---|---|
| "in most cases you will probably need to choose a routing library" | https://svelte.dev/docs/svelte/getting-started |
| "SvelteKit 3 came out on October 1, 2026" | https://svelte.dev/blog/sveltekit-3-is-here |
| "shallow routing" | https://svelte.dev/docs/kit/shallow-routing |
| Google's "a great idea" | https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics |
| "static adapter" | https://svelte.dev/docs/kit/adapter-static |
| "its docs warn" | https://svelte.dev/docs/kit/single-page-apps |

## 7. Facts and sources

Checked on 2026-12-17.

| Claim | Source |
|---|---|
| Svelte docs recommend SvelteKit, and describe Vite as the alternative | [Getting started](https://svelte.dev/docs/svelte/getting-started) |
| "In most cases, you will probably need to choose a routing library as well" | Same page |
| SvelteKit is the official router, with community alternatives | [Packages](https://svelte.dev/packages#routing) |
| Similar to Next and Nuxt | [SvelteKit introduction](https://svelte.dev/docs/kit/introduction) |
| SvelteKit 3 released 1 October 2026, configuration in the Vite config | [SvelteKit 3 is here](https://svelte.dev/blog/sveltekit-3-is-here) |
| SvelteKit 3 requires Svelte 5 | [Release candidate post](https://svelte.dev/blog/sveltekit-3-release-candidate) |
| Adapters are small plugins, and the list of official ones | [Adapters](https://svelte.dev/docs/kit/adapters) |
| Pages are rendered on the server or at build time by default | [Page options](https://svelte.dev/docs/kit/page-options) |
| `csr = false` sends no JavaScript, and goes in `+page.ts` like `ssr = false` | Same page, and our test |
| You can set up server rendering without SvelteKit (`render`, `hydrate`) | [svelte/server](https://svelte.dev/docs/svelte/svelte-server) |
| Single-page mode hurts speed and SEO | [Single-page apps](https://svelte.dev/docs/kit/single-page-apps) |
| Static 404 page needs the `fallback` setting. When to use `trailingSlash` | [Static adapter](https://svelte.dev/docs/kit/adapter-static) |
| Sitemap is manual work in SvelteKit | [SEO](https://svelte.dev/docs/kit/seo) |
| `npx sv create` can set up packaging for a component library | [Packaging](https://svelte.dev/docs/kit/packaging) |
| Separate backend: ignore the server files | [Project types](https://svelte.dev/docs/kit/project-types) |
| Laravel and Rails: Vite backend integration and `mount` | [Getting started](https://svelte.dev/docs/svelte/getting-started) |
| `onMount` doesn't run on the server | [Lifecycle hooks](https://svelte.dev/docs/svelte/lifecycle-hooks) |
| Newer Node versions word the `localStorage` error differently | [Node 26 docs](https://nodejs.org/docs/latest/api/globals.html). Not run on Node 26. |
| Top-level `input` since Vite 8.2, skipped without a warning before that | [Build guide](https://vite.dev/guide/build#multi-page-app), and test builds on six versions from 7.0.0 to 8.1.7 |
| Google: pre-rendering "is still a great idea" | [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| First commit 9 November, content pages 15 November 2026 | Hiragame git history |
| Plugin: 85 lines at first, 231 before French, 401 after it, 424 today | Git history of `scripts/content-pages.ts` in the Hiragame repo |
| 95 lines for the back button | `src/historyLayers.ts` in the Hiragame repo |
| 67 URLs, 18 posts in each language | https://hiragame.com/sitemap.xml |
| Plan to move to Astro after a handful of posts | Hiragame `CONTENT_PAGES_SPEC.md`, section 5 |
| 154 kB on the practice page, before any click | Hiragame build of 13 December, measured like the test below |

### How the test was done

1. Created both projects with the official tools: `npm create vite@latest -- --template svelte-ts` and `npx sv create --template minimal --types ts`.
2. Removed the demo content and the favicon from both. Put the same component in `src/App.svelte` and `src/routes/+page.svelte`.
3. SvelteKit: `adapter-static` 4.0.1 and `prerender = true`. For the third row, also `csr = false` in `+page.ts`.
4. Built both with Node 24.22.2 and served them locally with gzip level 9.
5. Opened each page in Chromium with Playwright, and added up every JavaScript file the browser downloaded. Opened it again with JavaScript turned off.

| Setup | Files | Bytes | Gzip bytes |
|---|---|---|---|
| Svelte with Vite | 1 | 28,680 | 11,373 |
| SvelteKit, static | 10 | 83,520 | 32,708 |
| SvelteKit, `csr = false` | 0 | 0 | 0 |

- Second page (a heading and one sentence) after a click: one file, 156 bytes with gzip.
- With `bundleStrategy: 'single'`: one file, about 33.4 kB with gzip.
- With the template's own layout and favicon left in: 34.1 kB instead of 32.7 kB.
- The component alone, compiled: 587 bytes.
- The facts review repeated the test with fresh projects, and the JavaScript numbers matched to the byte.

## 8. Before publishing

1. Nikola confirms section 4.
2. Create the images and save them in `public/img/blog/svelte-vs-sveltekit/`.
3. Copy the draft to `app/data/blog/svelte-vs-sveltekit/index.mdx` with the settings from section 2. The tables are already in the form the blog needs, because it doesn't support Markdown tables.
4. Replace the two `IMAGE` comments with the real images.
5. **Fix the code blocks on the blog.** The light style for inline code is also applied inside dark code blocks, so every line gets a light strip behind it. This affects older posts with code too. Add to the class list in `app/(pages)/blog/[slug]/page.tsx`: `[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit`
6. Add the source links, and the links from our other pages (section 6).
7. Set the dates, the reading time and the word count.
8. Build, then check the page on phone and desktop, the link preview and the schema.
9. If more than a month has passed, repeat the test with current versions.

## 9. Audit log

Three separate reviews on 2026-12-17: facts and code, writing and voice, SEO and publishing.

| Found | What changed |
|---|---|
| The "JavaScript turned off" column mixed up two things | Fixed. `csr = false` is now explained under the table. |
| `ssr = false` didn't say which file it goes in, and it doesn't work inside the component | File name added |
| The `localStorage` error text depends on the Node version | Added |
| The draft gave SvelteKit too much credit for the work it would have saved | Now says which jobs SvelteKit covers, and that the French version grew the plugin the most |
| 156 bytes was measured on an almost empty page | The post says so |
| Setup steps were missing (`npm install`, which files to replace, styles) | Added |
| "Practice happens on one page" was true only at the start | Corrected |
| The ending didn't follow from the rest of the post | New ending, to be confirmed in section 4 |
| Sentences were too short compared to the 2022 posts | Rewritten. The average sentence went from 13 to 16 words (older posts: 18), and the reasons are joined to the claims. |
| The advice to use SvelteKit was repeated six times | Cut down |
| The difference came after 200 words | Now in the second paragraph |
| Nothing for readers who already have a backend | Added to the questions |
| Markdown tables don't work on the blog | Replaced with tested HTML tables |
| The plan said the homepage lists the latest posts | Corrected |

**Not verified:** the post on a real Node 26 setup, and how each social network crops the link preview.
