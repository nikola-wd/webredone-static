import Image from 'next/image';

const partners = [
  'Full-Service agencies that need help with their overflow work.',
  'Web Design studios in search of a reliable development partner.',
  'Everyone else in need of a skilled and reliable web development team.',
];

export const HomeWhoWeWorkWith = () => {
  return (
    <section
      className="bg-white py-[100px] md:py-[120px] xl:py-[140px]"
      aria-label="Who we work with"
    >
      <div className="container grid items-center gap-[60px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[80px]">
        {/* Visual */}
        <div className="relative" data-reveal="left">
          <div className="relative overflow-hidden rounded-[24px] shadow-lift">
            <Image
              src="/img/webredone.com-who-we-work-with.webp"
              alt="webredone.com - who we work with image"
              width={560}
              height={640}
              priority
              className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[600px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/55 via-transparent to-transparent" />
          </div>
          {/* floating label chip */}
          <div className="absolute -bottom-6 left-6 rounded-2xl border border-black/5 bg-white px-6 py-4 shadow-card md:-right-8 md:left-auto">
            <span className="eyebrow">Who we work with</span>
          </div>
        </div>

        {/* Content */}
        <div data-reveal="right">
          <h2 className="mb-6 text-[34px] uppercase leading-[1.05] text-brand sm:text-[40px] lg:text-[48px]">
            We are all about{' '}
            <span className="gradient-text">partnerships</span>
          </h2>
          <p className="mb-9 max-w-[640px] text-[17px] leading-[1.6] text-[color:var(--muted)] lg:text-[19px]">
            Focus on what you do the best: design, sales, marketing, management
            and let us handle what we are the best at.
            <br />
            By partnering up, we can deliver way more, and way better.
          </p>

          <ul className="flex flex-col gap-4">
            {partners.map((text, i) => (
              <li
                key={text}
                data-reveal
                style={{ '--reveal-delay': `${i * 90}ms` } as React.CSSProperties}
                className="group flex items-start gap-4 rounded-2xl border border-black/[0.06] bg-mist/60 p-5 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:border-secondary/30 hover:bg-white hover:shadow-soft"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-secondary to-blue-bright text-[15px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(29,129,204,0.9)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[16px] font-medium leading-[1.5] text-brand lg:text-[17px]">
                  {text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
