# 0001. Remove the Theme Redone newsletter signup

- **Status:** Accepted
- **Date:** 2026-12-05
- **Decided by:** Nikola Ivanov

## Context

Every Theme Redone docs page ended with a "Join Our Newsletter — To get updates
about Theme Redone" form, and the docs header had a "Newsletter" link plus an
email icon.

In this Next.js port the form was **decorative only**: the email input and
"Subscribe" button had no `action`, no submit handler and no API call
(`app/components/ThemeRedone/SocialNewsletter.tsx`, removed in this change).
Nobody could subscribe through the new site.

On the live WordPress site (checked 2026-12-05):

- `https://webredone.com/theme-redone/` renders
  `<form id="tr-newsletter-form">` with a single `email` field.
- Its handler in
  `https://webredone.com/wp-content/themes/wr_theme/dist/js/tr-docs.min.js`
  sends `POST {site_root}wp-json/wp/v2/tr-newsletter-subscribe` with body
  `{ email }`, shows the server's `message` on HTTP 200, and pushes a
  `newsletter_form_submitted` event to `dataLayer` (Google Tag Manager).
- The route is listed in `https://webredone.com/wp-json/` as
  `/wp/v2/tr-newsletter-subscribe` (POST only, no declared args).
- It is a **custom endpoint registered by the `wr_theme` WordPress theme**,
  not a third-party form. None of the public pages checked (home, blog,
  theme-redone) load or reference any email service (searched for Mailchimp,
  Brevo/Sendinblue, MailerLite, ConvertKit, MailPoet, Klaviyo, HubSpot,
  ActiveCampaign, SendGrid, Mailgun, Substack, beehiiv, and others): no hits.

## Decision

Remove the newsletter signup from the Theme Redone docs:

- the "Join Our Newsletter" block (replaced by a `SocialFollow` component
  that keeps the social links and "Back to Top");
- the "Newsletter" link and the email (mailto) icon in the docs header.

## Consequences

- No more form that looks like it works but silently does nothing.
- There is no way to subscribe to Theme Redone updates on the new site.
  Social links remain the update channel.
- When the WordPress site is retired, the `tr-newsletter-subscribe` endpoint
  and anything it stored or forwarded will go with it.

## Follow-ups

- Before shutting down WordPress, find where existing subscribers went and
  export them (see Open questions).

## Open questions

- **Unverified: where subscriptions are stored or sent.** The handler's PHP is
  in the `wr_theme` theme on the server and is not in this repo or on this
  machine. To find out, search the live theme for the route:

  ```bash
  grep -rn "tr-newsletter-subscribe" wp-content/themes/wr_theme/
  ```

  The `register_rest_route(...)` callback shows whether emails are saved to
  the WordPress database (a custom table, post type or option), emailed to an
  inbox via `wp_mail`, or forwarded to an external mailing-list service, and
  which account or API key it uses.
