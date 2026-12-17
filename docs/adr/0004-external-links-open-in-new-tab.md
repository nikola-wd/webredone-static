# 0004. External links open in a new tab

- **Status:** Accepted
- **Date:** 2026-12-17
- **Decided by:** Nikola

## Context

- Nikola, 17 December 2026: external links must always open in a new tab, never in the same tab.
- Before this change, Markdown links in MDX content rendered as plain `<a>` tags with no `target`. That covered 58 external links in 23 MDX files under `app/data/` (blog posts and Theme Redone docs), counted with `grep -rhoE '\]\(https?://[^)]+\)' app/data --include='*.mdx'`.
- Three hand-written `<a>` tags in Theme Redone docs (`debugging-tracy`, `support`, `plans-for-the-future`) also had no `target`.
- Links written in components already opened in a new tab with `rel="noopener noreferrer"`: footer social links (`app/components/layout/Footer.tsx`), `GitHubLink.tsx`, `SocialFollow.tsx`, `InstallationSteps.tsx` and the contact page.

## Decision

- Every link that leaves webredone.com opens in a new tab with `target="_blank" rel="noopener noreferrer"`.
- Links within the site, including absolute `https://webredone.com/...` links, open in the same tab.
- MDX content gets this from `app/components/MdxLink.tsx`, mapped as the `a` component in the blog (`app/(pages)/blog/[slug]/page.tsx`), the Theme Redone docs (`app/components/ThemeRedone/docsMdx.tsx`) and the legal pages (`app/components/Sections/LegalPage.tsx`). Writers keep using plain Markdown links.
- Hand-written `<a>` tags, in MDX or components, must add `target="_blank" rel="noopener noreferrer"` themselves when they point outside the site.

## Consequences

- Readers keep the webredone.com page open when they follow a source or tool link.
- `noreferrer` stops the browser from sending a `Referer` header ([HTML Standard, link type "noreferrer"](https://html.spec.whatwg.org/multipage/links.html#link-type-noreferrer)), so sites we link to do not see webredone.com as the referrer. This matches what the components already did.
- Checked on a full build on 17 December 2026: all 713 external links on 102 HTML pages open in a new tab with `noopener`.
- Not changed: six internal links on `theme-redone/gutenberg-blocks-framework/block-structure/view-js` are written in the MDX with `target="_blank"`, so they open in a new tab.

## Follow-ups

None.

## Open questions

None.
