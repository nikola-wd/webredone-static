import Link from 'next/link';

const slides = [
  {
    title: 'Custom WordPress Development',
    content: [
      'We specialize in state-of-the art custom WordPress development.',
      'Everything is custom-coded from scratch and based on our in-house built Gutenberg-ready starter theme.',
      'We guarantee high level quality of code, fast load times and overall, best practices when it comes to code writing and optimization.',
    ],
    link: '/services/custom-wordpress-development/',
    linkText: 'More About WordPress Development',
  },
  {
    title: 'Custom Javascript Development',
    content: [
      `"Any application that can be written in JavaScript, will eventually be written in JavaScript." - Jeff Atwood`,
      'Jeff was not wrong. With the powers that Javascript, React, Node and other libraries/frameworks give us, we can create anything these days.',
      'Be it a web, mobile or a desktop app, we can do it.',
    ],
    link: '/services/javascript-development/',
    linkText: 'More About Javascript Development',
  },
  {
    title: 'Animation & Front-End development',
    content: [
      'Pixel-perfect front-end development and animation based on your Figma, Xd, Sketch, Photoshop or any other design file.',
      'We code responsive and optimized frontends based on your design that you can easily integrate in any framework/cms of choice.',
      'HTML or SVG animation to augment your visual presence.',
    ],
    link: '/services/front-end-development/',
    linkText: 'More about animation & front-end',
  },
];

export const HomeWhatWeDo = () => {
  return (
    <section
      className="relative overflow-hidden bg-white"
      aria-label="Homepage What We Do Section"
    >
      <div className="container pt-[110px] lg:pt-[90px] pb-[20px]">
        <h2 className="sec-title sec-title--with-lead" data-reveal>
          <span>What We Do</span>
        </h2>
        <p className="lead text-center" data-reveal>
          <span>
            We are a full-stack web development studio that specializes in
            crafting custom and scalable web solutions.
          </span>
          <br />
          <br />
          <span>
            Our set of services includes: Custom Wordpress theme development,
            Gutenberg blocks development, React apps development, web animation
            (SVG, Canvas, CSS) and optimization (load-time, SEO, accessibility).
          </span>
        </p>

        {/* Desktop (lg+) grid → swipeable scroll-snap row below */}
        <div className="-mx-[15px] flex snap-x snap-mandatory gap-6 overflow-x-auto px-[15px] pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {slides.map((slide, index) => (
            <article
              key={slide.title}
              data-reveal
              style={{ '--reveal-delay': `${index * 110}ms` } as React.CSSProperties}
              className="group relative flex w-[85%] shrink-0 snap-center flex-col overflow-hidden rounded-[20px] border border-black/[0.07] bg-white p-[36px] shadow-card transition-all duration-300 ease-spring hover:-translate-y-1.5 hover:border-secondary/30 hover:shadow-lift sm:w-[70%] md:w-[48%] lg:w-auto"
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-secondary to-accent transition-transform duration-300 ease-spring group-hover:scale-x-100" />
              <span className="mb-6 font-mono text-[13px] font-medium tracking-[0.2em] text-secondary/70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-5 text-[25px] font-bold leading-[1.1] text-brand xl:text-[27px]">
                {slide.title}
              </h3>
              <div className="flex-1 space-y-4">
                {slide.content.map(paragraph => (
                  <p
                    key={paragraph}
                    className="text-[15px] leading-[1.55] text-[color:var(--muted)] lg:text-[16px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <Link
                href={slide.link}
                className="group/link mt-7 inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-[0.06em] text-secondary transition-colors hover:text-brand"
              >
                {slide.linkText}
                <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                  →
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center pb-[10px]">
          <Link
            href="/services/"
            className="group inline-flex items-center gap-3 rounded-full border-2 border-secondary px-9 py-3.5 text-[15px] font-bold uppercase tracking-[0.12em] text-secondary transition-all duration-200 ease-spring hover:bg-secondary hover:text-white"
          >
            Services
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};
