import type { Metadata } from 'next';
import { PageHero } from '@/app/components/Sections/PageHero';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '@/app/lib/seo';

const seo: PageSeo = {
  path: '/contact-us/',
  title: 'Contact Us - Web Redone',
  description:
    'Full Stack Web Development Studio specialized in crafting custom web solutions: Wordpress, e-commerce, Node, Laravel, Vue, React. Contact us to get started.',
  ogTitle: 'Contact Us',
  ogType: 'article',
  datePublished: '2018-11-19T15:11:47+00:00',
  dateModified: '2019-09-23T03:18:47+00:00',
  breadcrumbs: [
    { name: 'Home', item: 'https://webredone.com/' },
    { name: 'Contact Us' },
  ],
};

export const metadata: Metadata = buildPageMetadata(seo);

const EMAIL = 'contact@webredone.com';

const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/webredone' },
  { label: 'X / Twitter', href: 'https://twitter.com/webredone' },
  { label: 'Instagram', href: 'https://www.instagram.com/webredone/' },
  { label: 'Facebook', href: 'https://www.facebook.com/webredone/' },
];

export default function ContactUsPage() {
  return (
    <main className="main-content bg-white">
      <SchemaGraph {...seo} />
      <PageHero
        title="Get in Touch"
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Contact Us', href: '/contact-us/' },
        ]}
        intro="Feeling ready to kick off a project with us or still have a couple of questions? Reach out — we'd love to hear from you."
      />

      <section className="relative isolate overflow-hidden bg-white py-[100px] md:py-[130px]">
        <div
          className="pointer-events-none absolute inset-0 bg-grid bg-[length:52px_52px] opacity-60 [mask-image:radial-gradient(circle_at_50%_30%,#000,transparent_70%)]"
          aria-hidden
        />
        <div className="container relative">
          <div className="mx-auto max-w-[880px]">
            {/* Email card — the one action */}
            <div
              data-reveal="zoom"
              className="relative isolate overflow-hidden rounded-[28px] bg-ink-gradient px-8 py-[70px] text-center shadow-lift md:px-16 md:py-[90px]"
            >
              <div
                className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-secondary/30 blur-[100px]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-accent/15 blur-[110px]"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-0 bg-grid-light bg-[length:50px_50px] opacity-40 [mask-image:radial-gradient(circle_at_50%_0%,#000,transparent_75%)]"
                aria-hidden
              />

              <span className="eyebrow eyebrow--center eyebrow--light relative mb-7">
                One email away
              </span>
              <p className="relative mb-9 text-[17px] leading-[1.6] text-white/75 md:text-[19px]">
                Tell us about your project, timeline and goals — we usually
                reply within one business day.
              </p>

              <a
                href={`mailto:${EMAIL}`}
                className="group relative inline-flex max-w-full items-center gap-4 rounded-2xl bg-white px-7 py-5 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] transition-all duration-200 ease-spring hover:-translate-y-1 hover:shadow-accent-glow md:px-10 md:py-6"
              >
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-secondary to-blue-bright text-white shadow-glow"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                    <path
                      d="M4 6h16v12H4z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m4 7 8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="truncate font-display text-[clamp(1.1rem,3.4vw,1.9rem)] font-bold tracking-[-0.01em] text-brand transition-colors group-hover:text-secondary">
                  {EMAIL}
                </span>
                <span
                  aria-hidden
                  className="hidden text-[22px] text-secondary transition-transform duration-200 group-hover:translate-x-1 sm:inline"
                >
                  →
                </span>
              </a>
            </div>

            {/* Secondary info row */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <div
                data-reveal
                style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
                className="rounded-2xl border border-black/[0.06] bg-mist/70 p-7"
              >
                <span className="eyebrow mb-4">Office</span>
                <address className="not-italic">
                  <p className="mb-0 text-[16px] leading-[1.7] text-brand">
                    Web Redone
                    <br />
                    Sarajevska 20
                    <br />
                    Belgrade, Serbia 11000
                  </p>
                </address>
              </div>
              <div
                data-reveal
                style={{ '--reveal-delay': '200ms' } as React.CSSProperties}
                className="rounded-2xl border border-black/[0.06] bg-mist/70 p-7"
              >
                <span className="eyebrow mb-4">Elsewhere</span>
                <ul className="flex flex-col gap-2">
                  {socials.map(s => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        rel="noopener noreferrer"
                        target="_blank"
                        className="group inline-flex items-center gap-2 text-[16px] font-medium text-brand transition-colors hover:text-secondary"
                      >
                        <span className="h-px w-4 bg-secondary/50 transition-all duration-300 ease-spring group-hover:w-6 group-hover:bg-accent" />
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
