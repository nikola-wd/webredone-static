import Link from 'next/link';
import { AnimatedCanvasGrid } from '../AnimatedCanvasGrid';

export const HomeHero: React.FC = () => {
  return (
    <section
      className="relative isolate overflow-hidden bg-ink-gradient"
      role="banner"
      aria-label="Homepage Hero Section"
    >
      {/* Signature Perlin dot field */}
      <AnimatedCanvasGrid className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.55]" />

      {/* Atmosphere: glow blobs + technical grid */}
      <div
        className="pointer-events-none absolute -left-[10%] top-[8%] -z-0 h-[460px] w-[460px] rounded-full bg-secondary/30 blur-[120px] animate-glow-pulse"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[2%] bottom-[6%] h-[380px] w-[380px] rounded-full bg-blue-bright/20 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-light bg-[length:60px_60px] opacity-[0.5] [mask-image:radial-gradient(circle_at_30%_40%,#000,transparent_72%)]"
        aria-hidden
      />

      <div className="container relative z-10 flex min-h-[640px] items-center pt-[150px] pb-[110px] md:min-h-[780px] md:pt-[170px]">
        <div className="max-w-[900px] md:pl-2">
          <p
            data-reveal
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className="mb-6 max-w-[560px] text-[22px] font-light leading-snug text-[#c4ddf3] md:text-[30px]"
          >
            We are a dedicated team of seasoned{' '}
            <span className="font-medium text-white">full-stack devs</span>
          </p>

          <p
            data-reveal
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            className="mb-4 font-mono text-[14px] uppercase tracking-[0.4em] text-accent/90 md:mb-6 md:text-[16px]"
          >
            and
          </p>

          <h1
            data-reveal
            style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
            className="max-w-[760px] text-white"
          >
            An extension of{' '}
            <span className="gradient-text">your team</span>
          </h1>

          <div
            data-reveal
            style={{ '--reveal-delay': '320ms' } as React.CSSProperties}
            className="mt-10 flex flex-wrap items-center gap-5 md:mt-12"
          >
            <Link
              href="/contact-us/"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-9 py-[18px] text-[15px] font-bold uppercase tracking-[0.12em] text-brand shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] transition-all duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-glow"
            >
              Let&apos;s partner up
              <span
                aria-hidden
                className="grid h-7 w-7 place-items-center rounded-full bg-secondary text-white transition-transform duration-200 ease-spring group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="/portfolio/"
              className="inline-flex items-center gap-2 px-2 py-2 text-[15px] font-medium text-white/80 transition-colors duration-200 hover:text-white"
            >
              <span className="h-px w-7 bg-accent" />
              View our work
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 md:flex"
        aria-hidden
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="flex h-9 w-[22px] items-start justify-center rounded-full border border-white/30 p-1.5">
          <span className="h-2 w-[3px] animate-bounce rounded-full bg-accent" />
        </span>
      </div>
    </section>
  );
};
