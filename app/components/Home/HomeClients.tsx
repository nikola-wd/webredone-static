import { LogoBixLabs } from '../SVG/LogoBixLabs';
import { LogoDreamHost } from '../SVG/LogoDreamHost';
import { LogoPeemz } from '../SVG/LogoPeemz';
import { LogoSiliPint } from '../SVG/LogoSiliPint';

// Logos are optically balanced by height (mirrors webredone.com), not scaled
// uniformly — each brand mark reads at a consistent visual weight.
const brands = [
  {
    Icon: LogoDreamHost,
    id: 'dreamhost',
    size: '[&>svg]:h-[34px] [&>svg]:w-auto',
  },
  { Icon: LogoBixLabs, id: 'bixlabs', size: '[&>svg]:h-[50px] [&>svg]:w-auto' },
  { Icon: LogoSiliPint, id: 'silipint', size: '[&>svg]:h-[70px] [&>svg]:w-auto' },
  { Icon: LogoPeemz, id: 'peemz', size: '[&>svg]:h-[50px] [&>svg]:w-auto' },
];

export const HomeClients = () => {
  return (
    <section
      className="relative isolate overflow-hidden bg-ink-gradient py-[90px] lg:py-[100px]"
      aria-label="Homepage Feedback Section"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-light bg-[length:54px_54px] opacity-30 [mask-image:radial-gradient(circle_at_50%_50%,#000,transparent_75%)]"
        aria-hidden
      />
      <div className="container relative">
        <div className="mb-12 flex justify-center" data-reveal>
          <span className="eyebrow eyebrow--center eyebrow--light">
            Trusted by
          </span>
        </div>
        <div className="grid grid-cols-2 items-center gap-y-14 md:grid-cols-4">
          {brands.map(({ Icon, id, size }, i) => (
            <div
              key={id}
              data-reveal
              style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}
              className={`flex items-center justify-center px-6 opacity-70 transition-all duration-300 ease-spring hover:scale-105 hover:opacity-100 md:[&:not(:last-child)]:border-r md:[&:not(:last-child)]:border-white/10 ${size}`}
            >
              <Icon />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
