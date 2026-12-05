import Image from 'next/image';

const reasons = [
  'Tested and proven process that helps us deliver',
  "We've been doing this since 2014, and we're in for the long run",
  'Clear communication and defined expectations is half a project done',
];

export const HomeWhyWebredone = () => {
  return (
    <section className="relative isolate mx-[14px] my-[10px] overflow-hidden rounded-[28px] py-[140px] md:mx-[24px] md:py-[150px] xl:py-[170px]">
      {/* Background image + overlays */}
      <Image
        src="/img/why-webredone-wide-image.webp"
        alt="Why WebRedone background"
        fill
        priority
        className="-z-20 object-cover"
      />
      <div
        className="absolute inset-0 -z-10 bg-ink-gradient opacity-[0.82]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-light bg-[length:60px_60px] opacity-40 [mask-image:radial-gradient(circle_at_50%_30%,#000,transparent_72%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-secondary/25 blur-[130px]"
        aria-hidden
      />

      <div className="container relative">
        <h2
          className="text-center font-extrabold uppercase leading-[1.04] text-white"
          data-reveal
        >
          Why <span className="gradient-text">WebRedone</span>
        </h2>
        <p
          className="mx-auto mb-[64px] mt-6 text-center text-[16px] tracking-[0.04em] text-white/65 md:text-[18px]"
          data-reveal
        >
          a.k.a. Why Work With Us
        </p>

        <div className="grid gap-5 lg:grid-cols-3 lg:gap-7">
          {reasons.map((text, i) => (
            <div
              key={text}
              data-reveal
              style={{ '--reveal-delay': `${i * 110}ms` } as React.CSSProperties}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-white/15 bg-white/[0.07] p-8 backdrop-blur-md transition-all duration-300 ease-spring hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white/[0.12] lg:p-10"
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-secondary to-accent transition-transform duration-300 ease-spring group-hover:scale-x-100" />
              <span className="mb-10 font-mono text-[14px] font-medium tracking-[0.2em] text-accent/80">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-[19px] font-bold leading-[1.3] text-white lg:text-[21px]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
