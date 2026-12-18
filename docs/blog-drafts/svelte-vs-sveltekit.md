# Blog draft: Svelte vs SvelteKit

- **Status:** approved by Nikola on 17 December 2026, final audit done. Not published.
- **Prepared:** 2026-12-17
- **Future URL:** `/blog/svelte-vs-sveltekit/`
- **Background:** idea 3 in [the SEO audit](../seo-content-audit-2026-12-17.md)

## 1. What this post should do

| | |
|---|---|
| Main keyword | svelte vs sveltekit: 480 searches a month worldwide, 140 in the US, difficulty 1 |
| Also covers | See the keyword table below |
| Reader | A developer who knows some Svelte or React and has to pick a setup |
| What they want | A quick answer, the difference, and a rule for choosing |
| What we get | Qualified visits, and a first modern JavaScript post since 2022 |

Demand for "svelte vs sveltekit" fell from 590 to 320 a month worldwide between December 2025 and November 2026 (US: 170 to 70). This is a small, easy target, not a traffic machine.

### Keywords (DataForSEO, checked 17 December 2026)

| Keyword | World / month | US / month | Difficulty | Where the post covers it |
|---|---|---|---|---|
| svelte vs sveltekit | 480 | 140 | 1 | Title, H1, slug, meta description, first H2 after the answer |
| what is sveltekit | 260 | 90 | 20 | "SvelteKit is a framework built around Svelte..." in the difference section |
| svelte vite / vite svelte | 260 | 30 / 40 | 30 | H2 "How to use Svelte with Vite, without SvelteKit" |
| sveltekit vs svelte | 170 | 40 | – | Same page, same intent |
| svelte without sveltekit | 50 | 10 | – | Same H2, and the short answer |
| sveltekit vs vite | 40 | 10 | – | "It also runs on Vite" and the comparison table |
| difference between svelte and sveltekit | 30 | 10 | – | H2 "Svelte vs SvelteKit: what is the difference?" |
| svelte or sveltekit, svelte vs svelte kit | 20 each | 10 or less | – | Same intent, no change needed |
| do I need sveltekit | no data | no data | – | Title question. Matches how people ask on Reddit and Stack Overflow, but has no measured volume. |

**Left out on purpose:** "sveltekit vs react" (50 US), "sveltekit vs nextjs" (70 US), "is Svelte worth learning", "why is Svelte not popular". Google shows them as related, but they are separate topics.

**Search intent:** informational. The AI Overview on top answers in one line ("Svelte is a UI component compiler, while SvelteKit is the full-stack application framework built on top of it"), then gives a table and a "which one to choose" list. Our post has all three, plus a test nobody else has.

### Who is on page 1 now (US, 17 December)

| # | Page | What it lacks |
|---|---|---|
| – | AI Overview (quotes Reddit, Okupter, arc.dev, Vercel and others) | First-hand results |
| 1 | Reddit thread, about 2 years old | Short opinions |
| 2, 7 | svelte.dev tutorial and docs | Says what SvelteKit does, not when to skip it |
| 3 | arc.dev, Sep 2026, updated Nov 2026, 4,400 words | Broad guide for hiring teams. Says a Svelte counter is 1 to 2 kB, shows no test |
| 4 | Okupter, 2023, updated Sep 2026, 1,060 words | Good summary, no test |
| 5 | dev.to, 2024, edited Sep 2025 | Personal overview, older setup |
| 6 | YouTube (Syntax), 5 years old | Before SvelteKit 1.0 |
| 8 | sveltekit.io, Jan 2024 | Before Svelte 5. Says both sizes are almost the same, shows no test |
| 9 | Go Forum thread, 2025 | Only about Go backends |
| 10 | Prismic, 2023 | Before Svelte 5 |

### Our angle

We read the five articles on page 1 (arc.dev, Okupter, dev.to, sveltekit.io and Prismic). None shows a test behind its size figures, and most stop at the difference. We can add:

1. **A test:** the same component built both ways, with what the browser downloads.
2. **A working setup without SvelteKit,** tested on current versions.
3. **The price of skipping it:** the list of things you'd write yourself.
4. **A clear rule** for when to use which.

The post doesn't mention Hiragame. That was Nikola's decision on 17 December.

## 2. Post settings

```yaml
slug: "svelte-vs-sveltekit"
title: "Svelte vs SvelteKit: Do You Need SvelteKit? - Web Redone"
metaDescription: "Svelte vs SvelteKit: what each one does, when you need SvelteKit, and how much JavaScript it adds. We built the same component both ways to find out."
heading: "Svelte vs SvelteKit: do you need SvelteKit? We measured the difference"
ogTitle: "Svelte vs SvelteKit: do you need SvelteKit? We measured the difference"
ogDescription: "Svelte vs SvelteKit: what each one does, when you need SvelteKit, and how much JavaScript it adds. We built the same component both ways to find out."
twitterTitle: ""
author: "Nikola"
headline: "Svelte vs SvelteKit: do you need SvelteKit? We measured the difference"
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
  caption: "The orange Svelte logo on a round glass platform, with the outline of an unbuilt floor plan on its left and glass rooms holding two browser windows on its right, like SvelteKit building a whole app around Svelte"
```

## 3. The draft

<!-- draft:start -->

Svelte and SvelteKit get mixed up all the time. The names are almost the same, and the docs are on the same website. Even the first command in the Svelte docs creates a SvelteKit project, so it's easy to think that you can't use one without the other.

The short version is this: Svelte is what you write your components in, and SvelteKit is a framework around it that adds pages, server rendering and data loading. You can use Svelte without SvelteKit, but not the other way around.

In this article, we will explain the difference, show you how to set up Svelte without SvelteKit, and go through the parts you'd have to write yourself in that case. We also built the same component both ways and measured what the browser downloads, so we can talk about real numbers instead of guessing.

## Do you need SvelteKit to use Svelte?

No, you don't need SvelteKit to use Svelte. Svelte works on its own, and a build tool like Vite is all you need to run it and build it. That's enough for widgets inside an existing website, and for an app that lives on one page and has no server code of its own. We'd start with SvelteKit for a site with many pages, for pages that Svelte creates and Google should rank, and for anything with your own server code.

## Svelte vs SvelteKit: what is the difference?

Svelte is a UI framework built around a compiler. You write components in `.svelte` files, and the compiler turns them into JavaScript and CSS. It doesn't care which URL a component is on, or where its data comes from, because that's not its job.

SvelteKit is a framework built around Svelte, by the same team. It adds pages, data loading, server rendering (the HTML is ready before any JavaScript runs), and most of what you need to ship a whole website. It does for Svelte what Next.js does for React, or Nuxt for Vue. It also runs on Vite, so you get the same dev server and the same build tool in both cases.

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

An adapter is a small plugin that prepares your SvelteKit app for the host it will run on. There are official ones for Vercel, Cloudflare, Netlify, Node and Bun servers, and one that creates plain static files.

## How to use Svelte with Vite, without SvelteKit

Vite has a Svelte template, so the first part is a breeze. Create the project, go into its folder, and install the packages. If it asks whether to install and start now, choose No, because we change a few files first:

```bash
npm create vite@latest my-app -- --template svelte-ts
cd my-app
npm install
```

This gives you one page with one Svelte app on it. If you'd rather have a plain HTML home page and the app on its own URL, you don't need a router, only one more HTML file. The template already has an `index.html`, a `src/main.ts` and a `vite.config.ts`, so replace their content with the code below. Only `app/index.html` is a new file.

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
    <p>No JavaScript here. <a href="/app/">Open the app</a></p>
  </body>
</html>
```

**app/index.html** is the page with the app. It has an empty element and one script:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>App</title>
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
    app: resolve(import.meta.dirname, 'app/index.html'),
  },
});
```

The `input` option at the top level needs Vite 8.2 or newer. In older versions, the same list goes under `build.rollupOptions.input`. Keep an eye on this one, because on an older Vite the build won't complain. It will just skip your second page. Only the type check (`npm run check`) and your editor flag the unknown option.

Run `npm run build`, and you get two HTML pages in the `dist` folder. The home page loads zero JavaScript, and the app is loaded only on `/app/`. You can upload that folder to any static host.

### What about routing?

Separate HTML files work well when the pages don't share much, because every link is a normal page load and the browser takes care of the rest. It's different if you're building something like a dashboard, where you move between many screens and parts of the page stay in place.

Svelte doesn't come with a router, and its docs say that in most cases you will probably need to choose a routing library. There are a few made by the community, but the official one is SvelteKit. If you ask us, once you need a router, it's time to go with SvelteKit.

## What you'll write yourself without SvelteKit

Svelte with Vite works great while the project is small. Once it grows, you start writing things that SvelteKit already has, so it's good to know the list before you decide:

1. **Pages and URLs.** Every page is its own HTML file, or you add a routing library.
2. **A shared layout.** Separate HTML files don't share a header and a footer. You copy them into every file, add a build step that does it for you, or mount them as a Svelte component on every page, and then they only show up after the JavaScript loads.
3. **HTML before JavaScript.** Anything Svelte renders is missing from the page until the JavaScript loads. Svelte can turn components into HTML on the server, but you have to set that up yourself.
4. **Loading data.** You fetch it yourself, usually inside your components, while SvelteKit has load functions that get the data before the page is rendered.
5. **Faster page changes.** In the default template, SvelteKit starts loading the next page when you hover over a link, or touch it on a phone. With Svelte and Vite, the next page only starts loading when you click, unless you set up preloading yourself.
6. **The back button.** On a phone, people swipe back to close a popup, and without extra code, that swipe takes them to the previous page instead. SvelteKit has a feature for this, called shallow routing.

A sitemap is something you'd write yourself in both cases, because SvelteKit doesn't create one either.

![A hand-built glass machine with gears turning blank sheets on a conveyor belt into finished web page layouts, like the parts you build yourself when you use Svelte without SvelteKit](/img/blog/svelte-vs-sveltekit/svelte-without-sveltekit-build-it-yourself-webredone.webp)

None of this is hard on its own, but it adds up, and that's the work SvelteKit takes off your hands.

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

We used Svelte 5.61.1, Vite 8.4.4 and SvelteKit 3.5.3, with the minimal SvelteKit template and the static adapter. We removed the demo content and the favicon from both projects, and all sizes are after gzip compression. A static build means that the HTML is created once, during the build. This is also called prerendering.

The last row needs an explanation. `csr = false` is a setting that tells SvelteKit not to send any JavaScript for that page. It goes in the page's `+page.ts` file, which sits next to the page component (`+page.svelte`) in `src/routes`. The button is there, but it never counts, even with JavaScript turned on. It's great for an article, and useless for an app.

If you've read that a Svelte counter is only 1 or 2 kB, that's the component without the rest. Ours compiles to 587 bytes before minifying, but the browser also needs the part of Svelte that runs it.

So, SvelteKit added about 21 kB, mostly for things this small page doesn't need, like the router. The good thing is that you pay for it once, not on every page. When we added a second page, with just a heading and one sentence, and clicked on a link to it, the browser downloaded only 156 bytes of new JavaScript. A real page would need more than that, but those 21 kB don't repeat.

The number of files is not something to worry about either. One setting (`bundleStrategy: 'single'`) puts all the JavaScript in one file, and in our test the size stayed about the same. The docs still recommend the default for most apps, because it loads the code for other pages only as people move to them.

Those 21 kB are a lot for one button, but in a real app your own components and libraries come on top, so they become a much smaller part of the total. We wouldn't skip SvelteKit because of its size.

## What about SEO?

For a page that people should find on Google, the last column in the table above matters more than the 21 kB. Svelte with Vite sends only the HTML you wrote by hand and adds the components when the JavaScript loads, while SvelteKit sends the finished HTML first.

![An empty browser window with its glass blocks still on the floor, like a page whose components are added when the JavaScript loads, next to a filled window, like the finished HTML that SvelteKit sends first](/img/blog/svelte-vs-sveltekit/svelte-vs-sveltekit-seo-finished-html-webredone.webp)

Google can run JavaScript, but its own docs still call server rendering or prerendering "a great idea", because it makes your website faster for users and crawlers, and because not all bots can run JavaScript.

That's why we put the text that should rank directly in the HTML, and use JavaScript for the parts that need it. It's the same reason we use React carefully [in WordPress themes](/blog/use-react-in-a-wordpress-theme/). If you build a whole website with only Svelte and Vite, and all of the text is inside components, you'd have to solve this yourself, while SvelteKit does it out of the box.

## When is Svelte with Vite enough, and when do you need SvelteKit?

We'd use **Svelte with Vite** for:

- a calculator, a form or a widget that goes into an existing website
- an app on one page that saves its data in the browser, or talks to an API you already have
- interactive parts of pages that come from WordPress, Laravel, Rails or another backend

We'd use **SvelteKit** for:

- a website with many pages, a blog or a shop
- pages that need to rank on Google, if Svelte is what creates them
- logins, form handling and other server code
- a dashboard with lots of screens
- a component library you want to publish, because `npx sv create` has a library template that sets up the packaging for you

If you're not sure, we'd go with SvelteKit. That's what the Svelte team recommends too, and you can ignore the parts you don't need yet. The one you'll notice early is server rendering, which we explain in the section about moving to SvelteKit. This command starts a new project:

```bash
npx sv create my-app
```

### Can you use Svelte in WordPress?

Very much so, and it's a good example of a project where you don't need SvelteKit. WordPress already takes care of the pages, the URLs and the HTML. The theme prints an empty element, and your script mounts the component into it, the same way as in `src/main.ts` above.

We've been doing the same thing with React for years. If you want to see how the script gets into the theme, read our article about [how to embed React components in WordPress](/blog/embed-react-components-in-wordpress-websites/). The tools in it are from 2022, but the idea is the same.

## Can you move from Svelte to SvelteKit later?

Yes. Our test component worked in both setups without a single change, so for components like that, the work is in everything around them. The pages move into `src/routes`, `index.html` becomes `src/app.html` (a template where SvelteKit fills in the head and the body), `src/main.ts` goes away, the `public` folder becomes `static`, the SvelteKit plugin replaces the Svelte one in the Vite config, and you pick an adapter for your host.

Delete the `svelte.config.js` file that the Vite template created, because SvelteKit 3 stops with an error while it's there. If you stay on a static host, use the static adapter and add `export const prerender = true` to `src/routes/+layout.ts`.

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

You can also turn off server rendering for that one page. Put `export const ssr = false` in the page's `+page.ts` file, not in the component. The page then starts empty, the same as in the Svelte with Vite setup. If your app keeps a lot of its data in the browser, go through it carefully before the move.

Keep in mind that SvelteKit 3 came out on October 1, 2026. It works only with Svelte 5, and its configuration now lives in the Vite config file. Many articles on this topic are older than that, so check the date before you copy any code.

## Commonly asked questions

### Do you need SvelteKit if you already have a backend?

It depends on what the backend does. If WordPress, Laravel or Rails already prints your pages, use Svelte with Vite and mount the components into them. If your backend is only an API, and the front end has many pages, SvelteKit still makes sense. It can call any API, and you don't have to use its server code.

### Can you use SvelteKit without a server?

Yes. If you use the static adapter and turn on prerendering, SvelteKit creates plain HTML, CSS and JavaScript files, and you can put them on any static host. Your server load functions then run once, during the build, and you can't use anything that needs a live server, such as form actions, which handle form posts on the server. If your host can't find pages like `/about`, set `trailingSlash` to `'always'` in your root layout (`src/routes/+layout.ts`).

SvelteKit can also build a single-page app with server rendering turned off, but its docs warn that this hurts both speed and SEO.

### Should you learn Svelte or SvelteKit first?

We'd start with the Svelte basics, which are components, props and state. You can do that inside a SvelteKit project, and leave routing and data loading for later.

## And that's a wrap

So, do you need SvelteKit? If your whole app lives on one page, or Svelte only adds interactive parts to pages that something else already builds, like WordPress, Svelte with Vite is enough, and you skip the 21 kB from our test. For a website with many pages, we'd start with SvelteKit, instead of writing everything on that list by hand.

We hope this helps you decide what to use for your own project. If you have any questions, or need a team for your next [JavaScript project](/services/javascript-development/), feel free to [say hi](/contact-us/). We'll be more than happy to help.

<!-- draft:end -->

## 4. Lines that speak for us

These lines are opinions, or say how we work. Nikola approved all of them on 17 December 2026.

| Line in the draft | Why it needed approval |
|---|---|
| "For a website with many pages, we'd start with SvelteKit" | The main conclusion of the post |
| "once you need a router, it's time to go with SvelteKit" | Opinion |
| "We wouldn't skip SvelteKit because of its size." | Opinion |
| "we put the text that should rank directly in the HTML, and use JavaScript for the parts that need it" | Says how we work. Based on the 2022 React post. |
| "We've been doing the same thing with React for years." | Based on the 2022 posts |

## 5. Images

Three images, all from Gemini. Numbers stay in an HTML table, because image generators get numbers wrong.

### Reference images to attach to prompt C

They are already in the repo, contain no text, and show the current WebRedone look:

1. `public/img/webredone-services-custom-javascript-development.jpg`
2. `public/img/webredone-services-custom-front-end-development.jpg`
3. `public/img/webredone-services-custom-wordpress-development.jpg`

**Export every image at 2K.** The default 16:9 size is about 1376 px wide, which is too small for the hero.

### Image A: hero (replaced by Image A2 on 18 December 2026; file deleted)

- **Where:** top of the post, blog list, "Latest Blog Posts" cards, link previews
- **File:** `svelte-vs-sveltekit-component-vs-app.jpg`, cropped to 1920×900
- **Alt:** "A glowing yellow cube alone on a round glass platform, like a Svelte component, next to the same cube in the middle of a glass building with several rooms, like a SvelteKit app". The blog uses the `caption` setting as the hero's alt text and as the schema image caption, so the alt lives there.
- **Done 17 December 2026:** Gemini made it from the prompt below without reference images, at 16:9 (2000×1125). Cropped to 1920×900 (94 px off the top and bottom), JPEG quality 82, 85 KB. No generator mark in the corners.
- **Reference images:** none. Nikola, 17 December 2026: first see what Gemini makes on its own.
- **Ratio:** 16:9 at 2K, the widest the Gemini ratio menu offers (1:1, 9:16, 3:4, 4:3, 16:9; checked on 17 December 2026). The hero shows the whole image at 1920×900 (2.13:1), so about 8% comes off the top and the bottom. The "Latest Blog Posts" cards and the blog list show it at 1.876:1, which also trims the sides, so the subject stays in the middle 80% both ways.

```text
Create a wide 16:9 image.

Style: clean isometric 3D render, like an illustration on a modern web agency's website. Dark navy background (#0c1824) with a very fine, faint grid on the floor that fades into the dark. Objects made of translucent blue glass and blue metal (#1d81cc), lit by a soft blue glow, with gentle reflections on the floor. Calm and minimal, with plenty of dark empty space. Yellow (#ecf03a) appears only where described below.

Scene: two groups on the same floor, same camera angle, same light.

Left group: one small glowing yellow cube standing alone on a simple round blue glass platform. Nothing else around it.

Right group: the same yellow cube, identical in size and shape, in the middle of a larger open structure made of blue glass: several empty rooms joined by short glowing blue corridors, like a small building with the roof removed.

Leave clear empty space between the two groups. Keep both groups inside the middle 80% of the height and the middle 80% of the width, because the top, bottom and sides will be cropped.

The two yellow cubes are the only yellow objects. No text, letters, numbers, logos, icons, people or watermarks.
```

### Image A2: new hero with the Svelte logo (replaces Image A)

Nikola, 17 December 2026: use a new hero with a logo instead; then: only one logo, the Svelte logo, in a hero that shows the meaning.

- **Logo file to attach** (transparent PNG, made from the official SVG): `svelte-logo.svg` from the official [sveltejs/branding](https://github.com/sveltejs/branding) repo. The SvelteKit logo (the same "S" plus "KIT", on the svelte.dev home page) is not used.
- **Usage conditions** ([sveltejs/branding README](https://github.com/sveltejs/branding), read 17 December 2026): the logo must not imply that the Svelte project or its contributors sponsor or endorse another project, service, product or organization, and any claim of compatibility must be accurate and in good faith. The repo has no license file. Our reading, not confirmed with the Svelte team: a comparison post that names the two tools does not imply endorsement.
- **Ratio:** 16:9, cropped to 1920×900 like Image A. Everything stays in the middle 80%.
- **File:** `svelte-vs-sveltekit-webredone.jpg`, 1920×900 (Gemini 2000×1125, 94 px cropped off the top and bottom), JPEG quality 82.
- **Alt** (the `caption` setting): "The orange Svelte logo on a round glass platform, with the outline of an unbuilt floor plan on its left and glass rooms holding two browser windows on its right, like SvelteKit building a whole app around Svelte"
- **Done 18 December 2026:** the logo shape matches the official logo, no generator mark in the corners. The "Latest Blog Posts" cards crop the far left of the plan and the far right of the rooms; the logo stays in the middle.
- **Meaning:** Svelte on its own is the logo with an unbuilt plan beside it; SvelteKit is the whole app built around the same Svelte.
- **If the logo comes out wrong:** paste the real logo over the generated one, so the shape is exact.

```text
Attached is the official Svelte logo. Copy it exactly: same shape, same proportions, same orange and white. Do not redraw it, change it or add anything to it. It is the only logo in the image, and it appears only once.

Create a wide 16:9 image.

Style: clean isometric 3D render, like an illustration on a modern web agency's website. Dark navy background (#0c1824) with a very fine, faint grid on the floor that fades into the dark. Objects made of translucent blue glass and blue metal (#1d81cc), lit by a soft blue glow, with gentle reflections on the floor. Calm and minimal, with plenty of dark empty space. The only warm colour is the orange of the logo.

Meaning: the picture shows Svelte on its own next to SvelteKit, which builds a whole web app around Svelte.

Center: the Svelte logo as an upright 3D emblem made of thick glossy glass in its own orange, standing on a round blue glass platform, turned toward the camera so the logo reads clearly.

Left of the logo: the floor is almost empty. Only faint, thin glowing outlines of a few rooms are drawn on the floor, like a plan that has not been built yet.

Right of the logo: the same plan is fully built in blue glass: several open rooms with low glass walls and no roof, joined by short glowing blue corridors that lead to the logo's platform. In two of the rooms stands a small upright glass browser window, filled with plain glass blocks.

Keep everything inside the middle 80% of the height and the middle 80% of the width, because the top, bottom and sides will be cropped.

The logo is the only orange object. No text, letters, numbers, icons, people or watermarks. The browser windows hold plain blocks, not fake writing.
```

### Image B: what you write yourself

- **Where:** "What you'll write yourself without SvelteKit", after the numbered list
- **File:** `svelte-without-sveltekit-build-it-yourself-webredone.webp`, 1600×900. Content images on the blog are WebP and end in `-webredone`, so this one does too (Nikola: put the brand in the image name).
- **Reference images:** none, like Image A (Nikola, 17 December 2026).
- **Ratio:** 16:9 at 2K, the same as Image A. Gemini's menu has no 3:2, and the post shows content images whole, so nothing is cropped.
- **Alt:** "A glass machine with gears, one glowing yellow, turning blank sheets on a conveyor belt into finished web page layouts, like the parts you build yourself when you use Svelte without SvelteKit"
- **Done 17 December 2026:** Gemini made it from the prompt below without reference images, at 16:9 (2000×1125). Resized to 1600×900, WebP quality 82. No generator mark in the corners.

```text
Create a wide 16:9 image.

Style: clean isometric 3D render, like an illustration on a modern web agency's website. Dark navy background (#0c1824) with a very fine, faint grid on the floor that fades into the dark. Objects made of translucent blue glass and blue metal (#1d81cc), lit by a soft blue glow, with gentle reflections on the floor. Calm and minimal, with plenty of dark empty space. Yellow (#ecf03a) appears only where described below.

Scene: in the center stands a small machine that looks built by hand, made of blue metal and glass, with visible gears, pipes and bolts. A short conveyor belt runs through it from left to right.

On the left, three blank flat glass sheets wait on the belt. On the right, three finished sheets come out. Each finished sheet has the same simple layout: a bar at the top, a few plain blocks in the middle, a bar at the bottom.

One gear in the machine glows yellow. Nothing else is yellow.

Keep the whole machine and all six sheets inside the image, with some dark space around them.

No text, letters, numbers, logos, icons, people or watermarks. The layout blocks must be plain shapes, not fake writing.
```

### Image C: what the browser gets first

- **Where:** "What about SEO?", after the first paragraph
- **File:** `svelte-vs-sveltekit-seo-finished-html-webredone.webp`, 1600×900, WebP like Image B.
- **Alt:** "An empty browser window with its glass blocks still on the floor, like a page whose components are added when the JavaScript loads, next to a filled window, like the finished HTML that SvelteKit sends first". It follows the section text: Svelte with Vite adds the components when the JavaScript loads, SvelteKit sends the finished HTML first.
- **Done 17 December 2026:** Gemini made it without reference images, at 16:9 (2000×1125), with the same style paragraph as Image B. Resized to 1600×900, WebP quality 82. No generator mark in the corners.

```text
Use the three attached images for style only: dark navy background, isometric 3D, blue glass and metal, soft glow, fine grid on the floor, yellow used only as the accent color. Do not copy their objects.

Draw one 3:2 scene with two upright browser windows made of blue glass, side by side, same size, same angle, standing on the floor with clear space between them.

Left window: the frame is there, but the inside is completely empty and dark. In front of it, on the floor, lies a small pile of loose glass blocks that have not been placed yet.

Right window: the same frame, already filled with neatly placed glass blocks: one wide bar at the top, two medium blocks in the middle, and one small glowing yellow block near the bottom, like a button.

The yellow block in the right window is the only yellow object.

No text, letters, numbers, icons, logos, people or watermarks. The blocks must be plain shapes, not fake writing.
```

### Check every generated image

- No letters, fake text, logos or generator mark in the corners
- Yellow is only where the prompt puts it
- Image A: the two cubes look the same, and nothing important is in the outer 10% on any side
- Image A: at least 1920 px wide before cropping
- Still clear at 400 px wide
- JPEG under about 200 kB

Images B and C have no logos. The hero has the official Svelte logo: it was attached to the prompt and the result checked against the official shape (see Image A2 and the branding conditions there).

## 6. Links

### From this post to our pages

All of these are already in the draft.

| To | Where in the post |
|---|---|
| `/blog/use-react-in-a-wordpress-theme/` | What about SEO? |
| `/blog/embed-react-components-in-wordpress-websites/` | Can you use Svelte in WordPress? |
| `/services/javascript-development/` | Ending |
| `/contact-us/` | Ending |

**Left out on purpose:** the Theme Redone box and links. Theme Redone ships Svelte 3 and needs Node 14, so the Svelte 5 code from this post would not work there. Add them after the update.

### From our pages to this post

| From | Change |
|---|---|
| `/blog/embed-react-components-in-wordpress-websites/` | After the sentence that points to the previous article, before the Theme Redone box: "Prefer Svelte? Read about [using Svelte with and without SvelteKit](/blog/svelte-vs-sveltekit/)." |
| `/blog/use-react-in-a-wordpress-theme/` | The same sentence, after the last paragraph, before the Theme Redone box |
| About, Portfolio, Services and every case study | Add the post by hand to "Latest Blog Posts" in `app/components/Sections/LatestBlogPosts.tsx`, first in the list. Take out the oldest card (Embed React). |
| `/theme-redone/scss-and-js-compilation-bundling/` | Wait for the Theme Redone update |
| `/services/javascript-development/` | Its paragraphs are plain text and can't hold links today. Not worth a code change for one link. |

The blog list and the sitemap pick up the post automatically. The homepage has no list of posts, only a link to the blog.

There is no link to this post in the text of the Hiragame case study, because the post isn't about Hiragame. The "Latest Blog Posts" cards at the bottom of every case study, Hiragame's included, show it like any other new post (found in the 18 December audit; kept, because the cards are a site-wide list and not a link written about Hiragame).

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
| Svelte is "a framework for building user interfaces on the web. It uses a compiler" | [Overview](https://svelte.dev/docs/svelte/overview) |
| Adapters are small plugins, and the list of official ones (Bun included) | [Adapters](https://svelte.dev/docs/kit/adapters) |
| Pages are rendered on the server or at build time by default | [Page options](https://svelte.dev/docs/kit/page-options) |
| `csr = false` sends no JavaScript, and goes in `+page.ts` like `ssr = false` | Same page, and our test |
| You can set up server rendering without SvelteKit (`render`, `hydrate`) | [svelte/server](https://svelte.dev/docs/svelte/svelte-server) |
| Single-page mode hurts speed and SEO | [Single-page apps](https://svelte.dev/docs/kit/single-page-apps) |
| When to use `trailingSlash` | [Static adapter](https://svelte.dev/docs/kit/adapter-static) |
| Sitemap is manual work in SvelteKit | [SEO](https://svelte.dev/docs/kit/seo) |
| `npx sv create` has a library template set up with `svelte-package` | [Packaging](https://svelte.dev/docs/kit/packaging), [sv create](https://svelte.dev/docs/cli/sv-create) |
| `output.bundleStrategy`: `'split'` is the default and recommended for most apps | [Vite plugin options](https://svelte.dev/docs/kit/@sveltejs-kit-vite) |
| `svelte.config.js` is no longer supported in SvelteKit 3 | [Migrating to SvelteKit 3](https://svelte.dev/docs/kit/migrating-to-sveltekit-3) |
| `app.html` placeholders `%sveltekit.head%` and `%sveltekit.body%` | [Project structure](https://svelte.dev/docs/kit/project-structure) |
| Pages with form actions can't be prerendered | [Page options](https://svelte.dev/docs/kit/page-options) |
| Separate backend: ignore the server files | [Project types](https://svelte.dev/docs/kit/project-types) |
| Load functions get data before the page is rendered | [Loading data](https://svelte.dev/docs/kit/load) |
| Links start loading on hover in the default template | [Link options](https://svelte.dev/docs/kit/link-options) |
| Laravel and Rails: Vite backend integration and `mount` | [Getting started](https://svelte.dev/docs/svelte/getting-started) |
| `onMount` doesn't run on the server | [Lifecycle hooks](https://svelte.dev/docs/svelte/lifecycle-hooks) |
| Newer Node versions word the `localStorage` error differently | [Node 26 docs](https://nodejs.org/docs/latest/api/globals.html). Not run on Node 26. |
| Top-level `input` since Vite 8.2, skipped without a warning before that | [Build guide](https://vite.dev/guide/build#multi-page-app), and test builds on six versions from 7.0.0 to 8.1.7 |
| Google: pre-rendering "is still a great idea" | [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |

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
- The component alone, compiled, not minified or gzipped: 587 bytes.
- About two thirds of the extra 21 kB (13,883 of 21,335 bytes, gzip) is the file with the router, history and preloading code.
- The facts review repeated the test with fresh projects, and the JavaScript numbers matched to the byte.

## 8. Before publishing

1. ~~Nikola confirms section 4.~~ Done on 17 December 2026.
2. Create the images and save them in `public/img/blog/svelte-vs-sveltekit/`. Done: hero (Image A2, Svelte logo), B and C.
3. ~~Copy the draft to `app/data/blog/svelte-vs-sveltekit/index.mdx` with the settings from section 2.~~ Done. From now on, edit the post there, not in this file.
4. ~~Replace the two `IMAGE` comments in the post with the real images.~~ Done.
5. ~~Fix the code blocks on the blog.~~ Done in `app/(pages)/blog/[slug]/page.tsx`. Older posts with code are fixed too.
6. ~~Add the source links, and the links from our other pages.~~ Done: six source links in the post, a link from both React posts, and the post is first in "Latest Blog Posts" (Embed React card removed).
7. ~~Set the dates, the reading time and the word count.~~ Set on 18 December 2026 (00:35 UTC), 13 minutes, 2,677 words, in the post and on its "Latest Blog Posts" card. **If the post goes live on a later day, change all of them again.**
8. Build, then check the page on phone and desktop, the link preview and the schema. Build and pages checked without images. **Check again once the images are in.**
9. If more than a month has passed, repeat the test with current versions.

## 9. Audit log

Three separate reviews on 2026-12-17: facts and code, writing and voice, SEO and publishing.

| Found | What changed |
|---|---|
| The "JavaScript turned off" column mixed up two things | Fixed. `csr = false` is now explained under the table. |
| `ssr = false` didn't say which file it goes in, and it doesn't work inside the component | File name added |
| The `localStorage` error text depends on the Node version | Added |
| 156 bytes was measured on an almost empty page | The post says so |
| Setup steps were missing (`npm install`, which files to replace, styles) | Added |
| Sentences were too short compared to the 2022 posts | Rewritten. The average sentence went from 13 to 16 words (older posts: 18), and the reasons are joined to the claims. |
| The advice to use SvelteKit was repeated six times | Cut down |
| The difference came after 200 words | Now in the second paragraph |
| Nothing for readers who already have a backend | Added to the questions |
| Markdown tables don't work on the blog | Replaced with tested HTML tables |
| The plan said the homepage lists the latest posts | Corrected |

**Second round, 17 December:** at Nikola's request, everything about Hiragame was taken out of the post. The intro, the ending and the section on what you write yourself were rewritten, the example app moved from `/practice/` to `/app/`, and the Hiragame screenshot and links were dropped.

**Third round, 17 December:** keywords checked again in DataForSEO, and a new fact check of every sentence against the docs, with new test builds. Nothing was flat wrong. Twelve lines were too absolute or too loose and are fixed: what Svelte is, the shared layout and preloading items, the warning about older Vite versions, `bundleStrategy`, the packaging line, what a static build can't do, the move to SvelteKit, the adapter list, and the ending. The setup heading now uses the "Svelte with Vite" keyword.

**Fourth round, 17 December:** Nikola approved section 4. Two more reviews: one followed every step as a reader would and re-measured all numbers (all reproduced), one read the post as a beginner and as an experienced Svelte developer. Fixed: the move to SvelteKit now says to delete the Vite template's `svelte.config.js` (SvelteKit 3 stops on it) and to turn on prerendering for a static host; the setup warns about the "install and start now" question in `create-vite`; `+page.ts` and the other new terms are explained where they first appear; the short answer now names widgets; the SEO section no longer says plain Vite sends an empty page; a few long sentences were split; the SvelteKit 3 note moved to the end of its section. Kept on purpose: "mostly" in "about 21 kB, mostly for things this small page doesn't need", because about two thirds of it is the router file.

**Not verified:** the post on a real Node 26 setup, and how each social network crops the link preview.

**Fifth round, 18 December:** three reviews before going live, one each for facts and code, quality, and keywords and links.
- **Facts:** all package versions are unchanged since 17 December. The setup steps, the size table (to the byte), the move to SvelteKit and all six source links checked out again. Two small fixes: create-vite asks "Add Vite DevTools?" before the install question (confirmed in the create-vite 9.4.1 source), so the post now says to answer No to both; and the older Vite option is now named as `build.rolldownOptions.input`, with `build.rollupOptions.input` before Vite 8.
- **Quality:** nothing must-fix. Applied: one name for the setup ("Svelte with Vite") everywhere, the `app.css` sentence no longer contradicts the replace step, a clearer server-rendering sentence, "pages built with Svelte that should rank on Google", the list after image B summed up before the sitemap line, the move-to-SvelteKit steps as a list, "but then" for the shared layout, the `/app/` page as the example for `ssr = false`, and more exact alt texts for the hero and image B. Not applied: a shorter FAQ answer, rewording the "None of this is hard" line, and keeping inline code on one line on phones.
- **Keywords and links:** title, H1, meta description, URL, headings, images, head tags, schema and sitemap are in order. Applied: "the difference between Svelte and SvelteKit" in the intro, and a longer anchor for the React post link. Kept: the post's card on the Hiragame case study (see section 6). For Nikola: the JavaScript service page the post links to doesn't mention Svelte, and the site-wide Organization schema logo (`/wp-content/uploads/2019/02/logo.png`) returns 404.
- **Dates** set to 18 December, word count 2,677.
