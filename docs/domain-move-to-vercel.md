# Moving webredone.com from WordPress (DreamHost) to Vercel

> **Status: DONE 2026-12-06.** webredone.com is served by Vercel
> (`server: Vercel`, Let's Encrypt cert). Cloudflare now has apex + `www`
> as CNAME → `db36c5fef64590d4.vercel-dns-016.com` (DNS only); `whm`
> record and both Cache Everything Page Rules deleted. `SITE_INDEXING=on`
> on Production. Verified on the live domain: 99/99 sitemap pages 200,
> 31/31 wp-content files 200, MX unchanged.
> **No redirects in code** (Nikola, 2026-12-06): WordPress/Yoast redirects
> were removed; old internal blog links were repointed to current slugs
> instead. Only `www`→apex (Vercel domain setting) and `http`→`https`
> (Vercel default) redirect.
> Search Console / Bing sitemap submission, test email and DreamHost
> cancellation done by Nikola (2026-12-06). Migration complete. The rest of this file is the plan as
> written before the move (kept for the record and for rollback).

Checklist for repointing `webredone.com` to the Vercel project
`webredone-static`. Findings collected on **2026-12-06**: public lookups
(`dig`, `whois`, `curl`, `openssl`) plus a read-only pass through the
Cloudflare dashboard (zone `webredone.com`, account
`13c366ece0f540a912310ba40a8100f4`). Nothing was changed. Re-check before
acting.

Related: [ADR 0002 (sitemap)](adr/0002-single-sitemap.md),
[ADR 0003 (Vercel hosting & indexing)](adr/0003-vercel-hosting-and-indexing.md),
[ADR 0001 (newsletter)](adr/0001-remove-theme-redone-newsletter.md).

---

## Current state (2026-12-06)

### Registrar

- **Cloudflare Registrar**, same Cloudflare account. Status Active,
  **auto-renew ON**, expires **2027-12-16**. Transfer lock on.
- DNS must stay on Cloudflare: Cloudflare Registrar domains always use
  Cloudflare nameservers (<https://developers.cloudflare.com/registrar/faq/>).

### Cloudflare zone (Free plan, full setup)

DNS records — all 15 (dashboard, 2026-12-06):

| Name | Type | Content | Proxy | Notes |
| --- | --- | --- | --- | --- |
| `webredone.com` | A | `69.163.147.170` | Proxied | **Website origin** — DreamHost (`dp-8ecc71920e.dreamhostps.com`). Serves the WordPress site. |
| `www` | CNAME | `webredone.com` | Proxied | Website. WordPress redirects `www` → apex. |
| `whm` | A | `67.205.53.152` | Proxied | DreamHost IP (`ip-67-205-53-152.dreamhost.com`). **Dead**: times out both through Cloudflare and directly. |
| `webredone.com` | MX ×5 | `aspmx.l.google.com` (1), `alt1`/`alt2` (5), `alt3`/`alt4` (10) | DNS only | Google Workspace mail. |
| `webredone.com` | TXT | `v=spf1 include:_spf.google.com ~all` | DNS only | SPF (Google). |
| `_dmarc` | TXT | `v=DMARC1; p=none; rua=…@dmarc-reports.cloudflare.net` | DNS only | DMARC, monitor only. |
| `google-contact._domainkey` | TXT | `v=DKIM1; k=rsa; p=…` | DNS only | DKIM — record comment: "dkim record for contact@webredone.com gmail smtp". |
| `default._domainkey` | TXT | `v=DKIM1; k=rsa; p=…` | DNS only | DKIM, origin unknown. |
| `1522905495316._domainkey` | TXT | `k=rsa; p=…` (1024-bit) | DNS only | DKIM, origin unknown (looks old). |
| `webredone.com` | TXT ×2 | `google-site-verification=…` | DNS only | Search Console. |

TTL: all `Auto` = 300 s
(<https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/>),
so a change (or rollback) takes ~5 minutes.

Other zone settings:

| Area | State |
| --- | --- |
| SSL/TLS mode | **Full** (automatic mode). Universal cert `webredone.com`, `*.webredone.com`, expires 2027-01-31. |
| Edge certificates | Always Use HTTPS **on**, Automatic HTTPS Rewrites on, TLS 1.3 on, Min TLS 1.0, **HSTS off** in Cloudflare (the HSTS header seen today comes from WordPress/DreamHost). |
| **Page Rules** (2 of 3) | `https://www.webredone.com/*` → Cache Level: **Cache Everything**; `https://webredone.com/*` → **Cache Everything**. Both enabled. |
| Redirect Rules | none |
| Cache Rules | none |
| Workers Routes | none |
| Security (WAF) rules | none |

**Email is Google Workspace, not DreamHost** — moving the website does not
affect mail.

---

## Steps

### 1. Before the switch — code (blockers)

- [ ] **Replace 31 `https://webredone.com/wp-content/...` URLs** in `app/`
      (og:image / schema images in blog posts, portfolio, SEO data). They
      404 once WordPress is gone → broken social previews. Point them to the
      copies in `public/img/`. Find them with:
      `grep -rhoE "https://webredone\.com/wp-(content|json|includes)[^\"' )]*" app | sort -u`
- [ ] **Add WordPress redirects** not yet ported: `/home/`, `/author/*`,
      3 legacy blog slugs.
- [ ] Push to `main`, confirm the Production deploy is Ready.

### 2. Vercel — get the DNS values

- [ ] Project `webredone-static` → **Settings → Domains**: add
      `webredone.com` and `www.webredone.com`, assign to **Production**.
- [ ] Set `www.webredone.com` to **redirect** to `webredone.com`
      (today WordPress does this; afterwards Vercel must).
- [ ] Copy the exact values Vercel shows: an **A** record for the apex and
      a **project-specific CNAME** for `www`
      (<https://vercel.com/docs/domains/working-with-domains/add-a-domain>).
      Don't reuse values from old guides.

### 3. Cloudflare — the cutover (DNS → Records)

| Record | Change from | Change to |
| --- | --- | --- |
| `webredone.com` A | `69.163.147.170`, Proxied | Vercel A value, **DNS only** (grey cloud) |
| `www` CNAME | `webredone.com`, Proxied | Vercel CNAME value, **DNS only** |

- **DNS only, not proxied.** Vercel recommends connecting directly; a proxy
  in front means two caches, weaker DDoS/bot signals, and Vercel's Bot
  Protection ruleset doesn't work
  (<https://vercel.com/kb/guide/can-i-use-a-proxy-on-top-of-my-vercel-deployment>).
- **Do not change nameservers.**

### 4. Cloudflare — cleanup right after

- [ ] **Delete both Page Rules (Cache Everything).** They do nothing while
      the records are DNS only, but if anyone ever turns the proxy back on
      they would cache Vercel's HTML at Cloudflare and serve stale pages.
- [ ] **Delete `whm.webredone.com`** (dead DreamHost IP, nothing answers).
- [ ] SSL/TLS mode, Always Use HTTPS, HTTPS Rewrites: only apply to proxied
      traffic — no change needed. Vercel issues its own certificate and
      redirects `http` → `https`.

### 5. Do NOT touch

- MX ×5, SPF TXT, `_dmarc` TXT, all three `_domainkey` TXT records,
  both `google-site-verification` TXT records.

### 6. Verify (≈5 min after the change, TTL 300 s)

- [ ] `curl -sI https://webredone.com/` → `server: Vercel`, HTTP 200.
- [ ] `curl -sI https://www.webredone.com/` → redirect to `https://webredone.com/`.
- [ ] `curl -sI http://webredone.com/` → redirect to `https://`.
- [ ] Vercel → Settings → Domains shows both domains **Valid**, cert issued.
- [ ] Spot-check old URLs: `/sitemap_index.xml`, `/post-sitemap.xml`,
      legacy blog slugs, `/home/`.
- [ ] Send a test email to/from `contact@webredone.com` (should be unaffected).
- [ ] Check the `strict-transport-security` header Vercel sends on the
      custom domain (today's WordPress sends `max-age=31536000`).

**Rollback** (≈5 min): change `webredone.com` back to **A**
`69.163.147.170` Proxied and `www` CNAME back to `webredone.com` Proxied
(and re-add the Cache Everything Page Rules if wanted). Keep DreamHost
running until the new site has been stable for a while.

### 7. Turn indexing on

- [ ] Vercel → Settings → Environment Variables: `SITE_INDEXING=on`,
      **Production only**; redeploy; confirm `X-Robots-Tag` is gone
      (ADR 0003).
- [ ] Google Search Console: submit `https://webredone.com/sitemap.xml`,
      remove `sitemap_index.xml` (ADR 0002). Same in Bing Webmaster Tools.

### 8. DreamHost — only after the new site is confirmed stable

- [ ] Find where Theme Redone newsletter signups went and export them
      (ADR 0001 — `grep -rn "tr-newsletter-subscribe" wp-content/themes/wr_theme/`).
- [ ] Back up WordPress files + database from `69.163.147.170`.
- [ ] Check which DreamHost plans/services exist (two different DreamHost
      IPs were in DNS), then cancel.

---

## Not verified (check by hand)

- **Which DKIM selectors are live.** `google-contact` is labelled as the
  Gmail one for `contact@webredone.com`. `default` and `1522905495316`
  have no label. Confirm in Google Admin → Apps → Google Workspace → Gmail →
  **Authenticate email** before deleting anything — or just leave them.
- **What `whm.webredone.com` was.** Name suggests an old WHM/cPanel panel;
  it doesn't respond. Safe to delete only if nothing you know uses it.
