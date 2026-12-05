import Link from 'next/link';
import { AnimatedCanvasGrid } from '../components/AnimatedCanvasGrid';

export default function NotFound() {
  return (
    <main className="main-content">
      <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden bg-ink-gradient pt-[80px] text-white">
        <AnimatedCanvasGrid className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-40" />
        <div
          className="pointer-events-none absolute inset-0 bg-grid-light bg-[length:58px_58px] opacity-40 [mask-image:radial-gradient(circle_at_50%_45%,#000,transparent_72%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-secondary/25 blur-[130px] animate-glow-pulse"
          aria-hidden
        />

        <div className="container relative z-10 py-24 text-center">
          <p className="mb-6 font-mono text-[13px] uppercase tracking-[0.4em] text-accent/90">
            Error — page not found
          </p>
          <h1 className="mx-auto font-display text-[clamp(6rem,22vw,15rem)] font-extrabold leading-none tracking-[-0.04em]">
            <span className="gradient-text">404</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[480px] text-[19px] leading-[1.6] text-white/75 md:text-[22px]">
            Oops! That page doesn&apos;t exist.
          </p>
          <p className="mx-auto mt-2 max-w-[480px] text-[16px] text-white/55 md:text-[17px]">
            Maybe try going back to the homepage again?
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-9 py-[16px] text-[14px] font-bold uppercase tracking-[0.12em] text-brand shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)] transition-all duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-glow"
            >
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-x-1"
              >
                ←
              </span>
              Back to homepage
            </Link>
            <Link
              href="/blog/"
              className="inline-flex items-center gap-2 px-2 py-2 text-[15px] font-medium text-white/80 transition-colors duration-200 hover:text-white"
            >
              <span className="h-px w-7 bg-accent" />
              Or read the blog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
