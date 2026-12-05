import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { MDX_OPTIONS } from '@/app/lib/mdxOptions';
import { DOCS_PROSE, baseDocsMdxComponents } from './docsMdx';

interface Crumb {
  name: string;
  href: string;
}

interface DocsArticleProps {
  breadcrumbs?: Crumb[];
  content: string;
  components: Record<string, unknown>;
}

/** Breadcrumbs + MDX body card shared by every Theme Redone docs page. */
export function DocsArticle({
  breadcrumbs,
  content,
  components,
}: DocsArticleProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_60px_-40px_rgba(22,40,56,0.35)] dark:border-white/10 dark:bg-[#0f1b27] dark:shadow-none">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="border-b border-slate-200 px-6 py-4 dark:border-white/10 md:px-10"
        >
          <ol className="flex flex-wrap items-center gap-y-1 text-sm text-slate-600 dark:text-slate-400">
            {breadcrumbs.map((crumb, index) => {
              const last = index === breadcrumbs.length - 1;
              return (
                <li key={crumb.href} className="flex items-center">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-2.5 text-slate-300 dark:text-slate-600"
                    >
                      /
                    </span>
                  )}
                  {last ? (
                    <span
                      aria-current="page"
                      className="font-semibold text-brand dark:text-white"
                    >
                      {crumb.name}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-secondary dark:hover:text-blue-bright"
                    >
                      {crumb.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <div className="px-6 py-8 md:px-10 md:py-10 xl:px-14 xl:py-12">
        <div className={DOCS_PROSE}>
          <MDXRemote
            source={content}
            components={{ ...baseDocsMdxComponents, ...components }}
            options={MDX_OPTIONS}
          />
        </div>
      </div>
    </article>
  );
}
