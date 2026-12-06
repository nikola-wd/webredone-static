# Moving webredone.com from WordPress (DreamHost) to Vercel

Checklist for repointing `webredone.com` to the Vercel project
`webredone-static`. Findings below were collected on **2026-12-06** with
read-only commands (`dig`, `whois`, `curl`, `openssl s_client`) — re-check
before acting, DNS may have changed.

Related: [ADR 0002 (sitemap)](adr/0002-single-sitemap.md),
[ADR 0003 (Vercel hosting & indexing)](adr/0003-vercel-hosting-and-indexing.md),
[ADR 0001 (newsletter)](adr/0001-remove-theme-redone-newsletter.md).

---

## Current state (2026-12-06)

| Item | Finding |
| --- | --- |
| Registrar | **Cloudflare Registrar** (WHOIS). Created 2018-12-16, **expires 2027-12-16**. `clientTransferProhibited` on. |
| DNS | Cloudflare nameservers `chad.ns.cloudflare.com`, `cortney.ns.cloudflare.com`. DNSSEC unsigned. |
| Website | `webredone.com` + `www` → Cloudflare proxy IPs (`188.114.96.3`, `188.114.97.3`, `2a06:98c1:3120::3`, `2a06:98c1:3121::3`) — orange cloud. Origin (DreamHost WordPress) hidden behind it. |
| Redirects | `http` → `https`; `www` → `https://webredone.com/` (301). |
| TLS | Cloudflare edge cert, Google Trust Services (CN=WE1), SAN `webredone.com`, `*.webredone.com`, valid until 2027-01-31. |
| HSTS | `strict-transport-security: max-age=31536000;` |
| Email | **Google Workspace**. MX: `1 aspmx.l.google.com`, `5 alt1/alt2.aspmx.l.google.com`, `10 alt3/alt4.aspmx.l.google.com`. |
| SPF | `v=spf1 include:_spf.google.com ~all` |
| DKIM | Key present at `default._domainkey.webredone.com`. Nothing at `google._domainkey`. |
| DMARC | `v=DMARC1; p=none; rua=mailto:…@dmarc-reports.cloudflare.net` (monitor only, reports to Cloudflare). |
| Other TXT | Two `google-site-verification=…` records (Search Console). |
| CAA | None. |
| Subdomains | None of ~40 common names resolve (mail, webmail, ftp, admin, api, app, blog, dev, staging, cdn, docs, smtp, imap, autodiscover, …). No wildcard. |

**Email is not on DreamHost** — moving the website does not affect mail.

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

### 2. Vercel

- [ ] Project → **Settings → Domains**: add `webredone.com` and
      `www.webredone.com`, assign to **Production**.
- [ ] Redirect `www` → apex (keeps current behaviour and canonicals).
- [ ] Copy the exact DNS values Vercel shows. Apex uses an **A** record;
      subdomains get a **project-specific CNAME** (Vercel docs:
      <https://vercel.com/docs/domains/working-with-domains/add-a-domain>).
      Don't reuse values from old guides.

### 3. Cloudflare DNS (DNS stays on Cloudflare)

- [ ] Apex `webredone.com` → the Vercel **A** record.
- [ ] `www` → the Vercel **CNAME**.
- [ ] Both **DNS only (grey cloud)**, not proxied. Vercel recommends
      connecting directly; a proxy in front means two caches, weaker
      DDoS/bot signals, and its Bot Protection ruleset doesn't work
      (<https://vercel.com/kb/guide/can-i-use-a-proxy-on-top-of-my-vercel-deployment>).
- [ ] **Do not switch nameservers to Vercel.** Cloudflare Registrar
      requires Cloudflare nameservers; other nameservers mean transferring
      the domain out (<https://developers.cloudflare.com/registrar/faq/>).
- [ ] Once traffic goes straight to Vercel, Vercel issues the certificate
      and handles `http`→`https` and `www`→apex; Cloudflare's proxy rules no
      longer apply. Check for Cloudflare Page/Redirect/Cache rules that
      expected the proxy and remove the stale ones.

### 4. Do NOT touch

- MX, SPF, DKIM (`default._domainkey`), DMARC, both
  `google-site-verification` TXT records.

### 5. After DNS switches

- [ ] Verify `https://webredone.com/` and `https://www.webredone.com/`
      serve the Vercel site (response header `server: Vercel`).
- [ ] Set env var `SITE_INDEXING=on` on **Production only**, redeploy,
      confirm `X-Robots-Tag` header is gone (ADR 0003).
- [ ] Google Search Console: submit `https://webredone.com/sitemap.xml`,
      remove old `sitemap_index.xml` (ADR 0002). Same in Bing Webmaster Tools.
- [ ] Spot-check old URLs: `/sitemap_index.xml`, `/post-sitemap.xml`,
      legacy blog slugs, `/home/` → redirect correctly.

### 6. DreamHost — only after the new site is confirmed live

- [ ] Find where Theme Redone newsletter signups went and export them
      (ADR 0001 — `grep -rn "tr-newsletter-subscribe" wp-content/themes/wr_theme/`).
- [ ] Back up WordPress files + database.
- [ ] Check which DreamHost plan/services exist (not visible from here),
      then cancel the hosting.

---

## Not verified (check by hand)

- **DKIM selector.** Google Workspace's default selector is `google`; the
  key found is at `default`. It may be custom or a leftover. Check Google
  Admin → Apps → Google Workspace → Gmail → **Authenticate email**, and
  turn DKIM on if it isn't.
- **Full DNS zone.** Cloudflare doesn't allow listing a zone from outside;
  subdomains outside the checked list may exist. Cloudflare dashboard →
  **DNS → Records → Export** shows everything.
- **Cloudflare rules.** Page Rules, Redirect Rules, Cache Rules, Firewall
  rules are not visible from outside.
- **Domain renewal.** Expires 2027-12-16 — confirm auto-renew is on in
  Cloudflare Registrar.
