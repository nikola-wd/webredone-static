# webredone-static

## Node version — always use nvm

This project runs on **Node v24.22.2**, managed with **nvm**. The version is pinned in `.nvmrc` (and `engines.node` in `package.json`).

Before running any `node` / `npm` / `npx` command:

```bash
source ~/.nvm/nvm.sh && nvm use
```

- Never run with whatever `node` happens to be on PATH — older versions (e.g. v10) are installed and break `next dev` ("SyntaxError: Unexpected token ?").
- Do not hardcode other version paths (e.g. `~/.nvm/versions/node/v22.x`). `.nvmrc` is the source of truth.
- If the Node version is changed: update `.nvmrc` and `engines.node` together, delete `node_modules` and `.next`, then run `npm install` again.
- npm 11 only runs package install scripts that are approved in `allowScripts` in `package.json` (currently `sharp`, `fsevents`). Approve new ones with `npm install-scripts approve <pkg>`.

## Dev server

```bash
source ~/.nvm/nvm.sh && nvm use && npm run dev
```

Runs at http://localhost:3000 (Next.js 15 + Turbopack).
