import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface NavigationLink {
  text: string;
  href: string;
}

interface PageNavigationProps {
  prevLink?: NavigationLink;
  nextLink?: NavigationLink;
}

const card =
  'group flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 transition-colors hover:border-secondary dark:border-white/10 dark:bg-[#0f1b27] dark:hover:border-blue-bright';

export function PageNavigation({ prevLink, nextLink }: PageNavigationProps) {
  if (!prevLink && !nextLink) return null;

  return (
    <nav
      aria-label="Documentation pages"
      className="flex flex-col gap-4 sm:flex-row"
    >
      {prevLink ? (
        <Link href={prevLink.href} className={card}>
          <ArrowLeft className="h-5 w-5 shrink-0 text-secondary transition-transform group-hover:-translate-x-1 dark:text-blue-bright" />
          <span className="min-w-0">
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Prev
            </span>
            <strong className="block truncate font-display text-brand dark:text-white">
              {prevLink.text}
            </strong>
          </span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}

      {nextLink ? (
        <Link href={nextLink.href} className={`${card} justify-end text-right`}>
          <span className="min-w-0">
            <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Next
            </span>
            <strong className="block truncate font-display text-brand dark:text-white">
              {nextLink.text}
            </strong>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-secondary transition-transform group-hover:translate-x-1 dark:text-blue-bright" />
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
    </nav>
  );
}
