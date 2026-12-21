# webredone-static

## Node version — always use nvm

This project runs on **Node v24.22.2**, managed with **nvm**. The version is pinned in `.nvmrc`; `engines.node` in `package.json` holds the major (`24.x`) — Vercel only selects major versions, and a `>=` range would make it build on the newest major.

Before running any `node` / `npm` / `npx` command:

```bash
source ~/.nvm/nvm.sh && nvm use
```

- Never run with whatever `node` happens to be on PATH — older versions (e.g. v10) are installed and break `next dev` ("SyntaxError: Unexpected token ?").
- Do not hardcode other version paths (e.g. `~/.nvm/versions/node/v22.x`). `.nvmrc` is the source of truth.
- If the Node version is changed: update `.nvmrc` and `engines.node` (major, e.g. `26.x`) together, delete `node_modules` and `.next`, then run `npm install` again.
- npm 11 only runs package install scripts that are approved in `allowScripts` in `package.json` (currently `sharp`, `fsevents`). Approve new ones with `npm install-scripts approve <pkg>`.

## Dev server

```bash
source ~/.nvm/nvm.sh && nvm use && npm run dev
```

Runs at http://localhost:3000 (Next.js 15 + Turbopack).

## Branches, hosting, indexing

- Hosted on Vercel. `main` → Production, `develop` → staging (Preview). Push to deploy. Details: `docs/adr/0003-vercel-hosting-and-indexing.md`.
- Search indexing is off everywhere unless the build has `SITE_INDEXING=on` (then no `X-Robots-Tag: noindex` header). Set it only on Vercel Production, only after the domain points here.

## Links

Links that leave webredone.com always open in a new tab (`target="_blank" rel="noopener noreferrer"`); links within the site never do. Markdown links in MDX get this from `app/components/MdxLink.tsx`; hand-written `<a>` tags must add it themselves. See `docs/adr/0004-external-links-open-in-new-tab.md`.

Internal links end with a slash (`/about-us/`, not `/about-us`). `trailingSlash: true` in `next.config` makes every URL without one a 308 redirect.

## Blog scope

The blog is no longer only about websites. Nikola, 20 December 2026: "I am pivoting from writing about only websites related stuff on this website." The first general post is `types-of-generative-ai`.

- Write each post about its own topic. Do not bend a general topic into a website angle: no "what it means for your website" sections, "on a website" table columns or website-only examples unless the post is about websites.
- Websites and our services can still appear where they fit, as one use among others, and internal links to service pages and older posts are still welcome there.
- Lists of AI models and tools cover makers from everywhere, not only US ones (Nikola, same day: "do not be biased towards USA"). Do not label or sort makers by country: no "Chinese models" section or FAQ, no "Swiss" or "Germany's" before a name (Nikola, 21 December 2026: "it's not important whether they are USA or Chinese"). Places stay only where they say where a product is offered or which rules apply.
- Topics and tools are not limited to what Nikola has used. A post can cover any tool, product or subject; do not make personal use or a hands-on test a condition for a topic or for a tool in a list (Nikola, 21 December 2026: "WE CAN WRITE WHATEVER WE WANT!! NOT ONLY WHAT I USED!!!"). After one AI post, the next posts do not have to be about AI (same day).

## Architecture Decision Records

Decisions that remove/replace a feature or service, change a cross-cutting convention, or leave follow-up work outside the repo get an ADR in `docs/adr/` — copy `docs/adr/TEMPLATE.md` to the next `NNNN-title.md`, add it to the index in `docs/adr/README.md`, and commit it with the change. Read existing ADRs before reversing a past decision.
