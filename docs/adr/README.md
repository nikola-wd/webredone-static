# Architecture Decision Records (ADRs)

Short, permanent notes about decisions that change what the site does or how
it is built — and **why** they were made. Code and git history show *what*
changed; ADRs keep the *reasoning* and the open follow-ups.

## When to write one

Write an ADR when a change:

- removes or replaces a feature, integration or third-party service
  (newsletter, forms, analytics, hosting, CMS…);
- changes a cross-cutting convention (routing/URLs, SEO, theming, data
  storage, toolchain/runtime versions);
- leaves follow-up work that someone must do outside this repo (server,
  DNS, accounts, redirects).

Pure styling tweaks and bug fixes don't need one.

## How

1. Copy [`TEMPLATE.md`](TEMPLATE.md) to `NNNN-short-kebab-title.md`, using the
   next free 4-digit number. Numbers are never reused.
2. Fill in every section. State facts with their source (file, URL, command
   output). Anything not verified goes under **Open questions**, labelled as
   unverified — never guessed.
3. Commit the ADR in the same commit as the change it describes.
4. ADRs are append-only. To reverse a decision, write a new ADR and set the
   old one's status to `Superseded by NNNN`.
5. Add the ADR to the index below.

## Index

| #    | Title                                                                  | Status   | Date       |
| ---- | ---------------------------------------------------------------------- | -------- | ---------- |
| 0001 | [Remove the Theme Redone newsletter signup](0001-remove-theme-redone-newsletter.md) | Accepted | 2026-12-05 |
| 0002 | [One sitemap.xml instead of Yoast's sitemap index](0002-single-sitemap.md) | Accepted | 2026-12-05 |
| 0003 | [Host on Vercel; indexing off by default](0003-vercel-hosting-and-indexing.md) | Accepted | 2026-12-06 |
| 0004 | [External links open in a new tab](0004-external-links-open-in-new-tab.md) | Accepted | 2026-12-17 |
