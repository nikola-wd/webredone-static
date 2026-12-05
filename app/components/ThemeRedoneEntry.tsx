import Link from 'next/link';
import { LogoThemeRedone } from './SVG/LogoThemeRedone';

export const ThemeRedoneEntry = () => {
  return (
    <section className="bg-white px-[15px] py-[70px] md:py-[90px]">
      <div
        className="container relative isolate overflow-hidden rounded-[28px] border border-secondary/10 bg-gradient-to-br from-[#eaf4fc] via-[#e6f3fb] to-[#f4faff] px-6 py-[110px] text-center md:py-[120px]"
        data-reveal
      >
        {/* atmosphere */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-grid bg-[length:48px_48px] opacity-50 [mask-image:radial-gradient(circle_at_50%_30%,#000,transparent_70%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-16 -top-16 -z-10 h-72 w-72 rounded-full bg-accent/25 blur-[110px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 right-0 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-[120px]"
          aria-hidden
        />

        {/* big faded TR watermark */}
        <div
          className="pointer-events-none absolute -right-6 top-1/2 -z-10 -translate-y-1/2 opacity-[0.06] md:opacity-[0.08]"
          aria-hidden
        >
          <svg
            className="h-[420px] w-auto"
            width="615"
            height="536"
            viewBox="0 0 615 536"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M156.473 527.539V1.08789H398.196C423.901 1.08789 447.628 6.27827 469.378 16.659C491.128 27.0398 509.913 41.1279 525.731 58.9235C541.549 76.2248 553.66 95.7505 562.064 117.501C570.961 139.251 575.41 161.248 575.41 183.493C575.41 203.76 572.444 223.285 566.512 242.07C560.581 260.854 551.93 278.155 540.561 293.973C529.191 309.297 515.597 322.644 499.779 334.013L611.001 527.539H452.324L359.639 365.897H301.062V527.539H156.473ZM301.062 239.845H392.264C398.196 239.845 403.881 237.621 409.318 233.172C414.756 228.723 419.205 222.297 422.665 213.893C426.619 205.49 428.597 195.356 428.597 183.493C428.597 171.135 426.372 161.001 421.923 153.092C417.969 144.688 412.779 138.262 406.352 133.813C400.42 129.364 394.489 127.14 388.557 127.14H301.062V239.845Z"
              fill="#162838"
            />
          </svg>
        </div>

        <div className="relative mx-auto flex max-w-[720px] flex-col items-center">
          <span className="eyebrow eyebrow--center mb-8">Open source</span>
          <LogoThemeRedone />
          <p className="mb-9 max-w-[644px] text-[20px] leading-[1.5] text-[rgba(12,24,36,0.78)] md:text-[22px]">
            We have developed and open-sourced a WordPress starter theme for
            creating state-of-the-art Gutenberg blocks based websites with an
            intuitive and fast workflow.
          </p>

          <Link
            href="/theme-redone/"
            className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-4 text-[15px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(22,40,56,0.8)] transition-all duration-200 ease-spring hover:bg-secondary hover:-translate-y-0.5"
          >
            Learn more about Theme Redone
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};
