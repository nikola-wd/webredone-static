import { MdxLink } from '@/app/components/MdxLink';

/**
 * Shared typography + MDX element mapping for every Theme Redone docs page.
 *
 * Colors live on the `prose` wrapper (with dark variants) instead of on each
 * element, so light AND dark mode stay readable. The `dark` class is set on
 * the ThemeRedoneLayout wrapper.
 */

/** Docs text blue: brand #1d81cc is only 4.15:1 on white; this is 5.6:1 (WCAG AA). */
export const DOCS_PROSE = [
  'prose prose-lg max-w-none dark:prose-invert',
  // rhythm — no giant gaps; first element never pushes the page down
  '[&>*:first-child]:mt-0',
  'prose-headings:font-display prose-headings:font-bold prose-headings:normal-case prose-headings:tracking-[-0.02em]',
  'prose-headings:text-brand dark:prose-headings:text-white',
  'prose-h1:text-[clamp(2rem,4vw,3rem)] prose-h1:leading-[1.1] prose-h1:mb-6',
  'prose-h2:mt-14 prose-h2:mb-5 prose-h2:text-[clamp(1.6rem,3vw,2.2rem)]',
  'prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-[1.45rem]',
  'prose-h4:mt-8 prose-h4:mb-3 prose-h4:text-[1.2rem]',
  // body copy: high contrast in both modes
  'prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-[1.75]',
  'prose-li:text-slate-700 dark:prose-li:text-slate-300 prose-li:my-1.5',
  'prose-strong:text-brand dark:prose-strong:text-white',
  'prose-a:font-medium prose-a:text-[#176bab] prose-a:underline prose-a:decoration-[#176bab]/30 prose-a:underline-offset-4 hover:prose-a:decoration-[#176bab]',
  'dark:prose-a:text-sky-300 dark:prose-a:decoration-sky-300/40',
  'prose-blockquote:border-secondary prose-blockquote:text-slate-600 dark:prose-blockquote:text-slate-300',
  // inline code (fenced/CodeBlock code is styled separately)
  'prose-code:before:content-none prose-code:after:content-none',
  'prose-code:rounded-md prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.88em] prose-code:font-medium prose-code:text-[#176bab]',
  'dark:prose-code:bg-white/10 dark:prose-code:text-sky-300',
  'prose-pre:bg-[#0f1b27] prose-pre:text-slate-100',
  '[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit',
  'prose-hr:border-slate-200 dark:prose-hr:border-white/10',
  'prose-th:text-brand dark:prose-th:text-white prose-td:text-slate-700 dark:prose-td:text-slate-300',
].join(' ');

/**
 * Plain markdown images: rendered at their natural size (never upscaled /
 * zoomed), capped at the column width.
 */
export const baseDocsMdxComponents = {
  a: MdxLink,
  img: ({ src, alt }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === 'string' ? src : ''}
      alt={alt || ''}
      loading="lazy"
      className="block h-auto max-w-full rounded-xl border border-slate-200 dark:border-white/10"
    />
  ),
};
