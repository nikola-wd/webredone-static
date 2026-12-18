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

## Architecture Decision Records

Decisions that remove/replace a feature or service, change a cross-cutting convention, or leave follow-up work outside the repo get an ADR in `docs/adr/` — copy `docs/adr/TEMPLATE.md` to the next `NNNN-title.md`, add it to the index in `docs/adr/README.md`, and commit it with the change. Read existing ADRs before reversing a past decision.
