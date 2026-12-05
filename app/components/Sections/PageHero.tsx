import Link from 'next/link';
import { AnimatedCanvasGrid } from '../AnimatedCanvasGrid';

export interface Crumb {
  name: string;
  href: string;
}

interface PageHeroProps {
  title: string;
  crumbs: Crumb[];
  /** optional supporting line under the title */
  intro?: string;
  /** optional photographic background (case studies) */
  bgImage?: string;
  /** center the content (used with bgImage case-study heroes) */
  center?: boolean;
}

/**
 * Shared inner-page hero: deep ink gradient, the signature Perlin dot field,
 * atmospheric glow + grid, a breadcrumb trail and a large display title.
 * Pass `bgImage` to layer a photo under the gradient for case-study pages.
 */
export const PageHero = ({
  title,
  crumbs,
  intro,
  bgImage,
  center = false,
}: PageHeroProps) => {
  return (
    <section
      className={`relative isolate flex min-h-[440px] items-center overflow-hidden bg-ink-gradient pt-[120px] pb-[60px] text-white md:min-h-[520px] md:pt-[150px] ${
        center ? 'md:min-h-[600px]' : ''
      }`}
      role="banner"
    >
      {bgImage ? (
        <>
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{ backgroundImage: `url('${bgImage}')` }}
            aria-hidden
          />
          <div
            // Light scrim: the case-study photo must stay clearly visible (as
            // on the live site); just enough darkening for the white title.
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(12,24,36,0.55),rgba(12,24,36,0.2)_70%),linear-gradient(180deg,rgba(12,24,36,0.45),transparent_35%)]"
            aria-hidden
          />
        </>
      ) : (
        <AnimatedCanvasGrid className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-50" />
      )}

      <div
        className="pointer-events-none absolute -left-[6%] top-[10%] h-[380px] w-[380px] rounded-full bg-secondary/25 blur-[120px] animate-glow-pulse"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-light bg-[length:58px_58px] opacity-40 [mask-image:radial-gradient(circle_at_25%_50%,#000,transparent_72%)]"
        aria-hidden
      />

      <div className={`container relative z-10 ${center ? 'text-center' : ''}`}>
        <ol
          className={`mb-7 flex flex-wrap items-center gap-2 font-mono text-[13px] tracking-[0.12em] md:text-[14px] ${
            bgImage
              ? 'text-white/85 [text-shadow:0_1px_8px_rgba(12,24,36,0.6)]'
              : 'text-white/55'
          } ${center ? 'justify-center' : ''}`}
          data-reveal
        >
          {crumbs.map((crumb, i) => {
            const last = i === crumbs.length - 1;
            return (
              <li
                key={`${crumb.href}-${i}`}
                className="flex items-center gap-2"
              >
                {i > 0 && <span className="text-accent/70">/</span>}
                <Link
                  href={crumb.href}
                  className={
                    last
                      ? 'text-white'
                      : `${bgImage ? 'text-white/85' : 'text-white/55'} transition-colors hover:text-white`
                  }
                >
                  {crumb.name}
                </Link>
              </li>
            );
          })}
        </ol>

        <h1
          className={`text-[clamp(2.8rem,8vw,7rem)] font-extrabold uppercase leading-[0.95] text-white ${
            bgImage ? '[text-shadow:0_4px_30px_rgba(12,24,36,0.45)]' : ''
          } ${center ? 'mx-auto max-w-[18ch]' : 'max-w-[14ch]'}`}
          data-reveal
          style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
        >
          {title}
        </h1>

        {intro && (
          <p
            className={`mt-7 max-w-[620px] text-[17px] leading-[1.6] text-white/70 md:text-[19px] ${
              center ? 'mx-auto' : ''
            }`}
            data-reveal
            style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
          >
            {intro}
          </p>
        )}
      </div>
    </section>
  );
};
