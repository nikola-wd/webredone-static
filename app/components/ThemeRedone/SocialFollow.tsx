import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Twitter, ArrowUp } from 'lucide-react';

/**
 * "Follow us" social links + back-to-top, shown under every docs page.
 * (The Theme Redone newsletter signup was removed — see docs/adr/0001.)
 */
const socials = [
  {
    href: 'https://www.facebook.com/webredone/',
    label: 'Facebook',
    Icon: Facebook,
    color: 'text-[#1877F2]',
  },
  {
    href: 'https://www.instagram.com/webredone/',
    label: 'Instagram',
    Icon: Instagram,
    color: 'text-[#E4405F]',
  },
  {
    href: 'https://www.linkedin.com/company/webredone',
    label: 'LinkedIn',
    Icon: Linkedin,
    color: 'text-[#0A66C2]',
  },
  {
    href: 'https://twitter.com/webredone',
    label: 'Twitter',
    Icon: Twitter,
    color: 'text-[#1DA1F2]',
  },
];

export function SocialFollow({ title }: { title: string }) {
  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0f1b27] md:flex-row md:items-center md:justify-between md:p-8">
      <div>
        <h5 className="mb-4 flex items-center text-xl font-bold text-brand dark:text-white">
          <span
            aria-hidden="true"
            className="mr-3 h-6 w-1 rounded-full bg-gradient-to-b from-secondary to-blue-600"
          />
          {title}
        </h5>
        <div className="flex flex-wrap gap-3">
          {socials.map(({ href, label, Icon, color }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Webredone on ${label}`}
              className="rounded-xl border border-slate-200 bg-white p-3 transition-transform duration-200 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5"
            >
              <Icon className={`h-6 w-6 ${color}`} />
            </Link>
          ))}
        </div>
      </div>

      <Link
        href="#tr-docs-top"
        className="inline-flex items-center gap-2 self-start rounded-xl bg-slate-100 px-5 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-200 hover:text-brand dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white md:self-center"
      >
        <ArrowUp className="h-4 w-4" />
        Back to Top
      </Link>
    </div>
  );
}
