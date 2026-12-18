// components/ContactCTA/ContactCTA.tsx
import Link from 'next/link';

export const ContactCTA = () => {
  return (
    <section className="bg-white px-[15px] py-[20px] md:px-6">
      <div
        className="container relative isolate flex flex-col items-center overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#2f9be8_0%,#1d81cc_42%,#162838_100%)] px-6 py-[100px] text-center md:py-[120px]"
        data-reveal="zoom"
      >
        {/* Dots Pattern */}
        <div
          className="pointer-events-none absolute -left-20 top-16 h-[460px] w-[460px] rotate-[30deg] bg-dots-light bg-[length:22px_22px] bg-repeat opacity-25
          md:h-[52vw] md:w-[52vw] md:-left-[10vw]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -right-[200px] bottom-8 h-[460px] w-[460px] rotate-[-60deg] scale-[0.7] bg-dots-light bg-[length:22px_22px] bg-repeat opacity-25
          md:h-[52vw] md:w-[52vw] md:-right-[24vw]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[260px] w-[420px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
          aria-hidden
        />

        <h2 className="relative z-[1] max-w-[820px] text-balance text-white">
          Have a project or partnership in mind?
        </h2>

        <Link
          href="/contact-us/"
          className="group relative z-[1] mt-10 inline-flex items-center gap-3 rounded-2xl bg-white px-10 py-[18px] text-[18px] font-bold text-brand shadow-[0_20px_45px_-18px_rgba(0,0,0,0.55)] transition-all duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-accent-glow"
        >
          Let&apos;s talk
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white transition-transform duration-200 ease-spring group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
};
