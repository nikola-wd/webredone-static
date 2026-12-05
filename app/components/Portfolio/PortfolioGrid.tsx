'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface PortfolioCard {
  title: string;
  text: string;
  href: string;
  image: string;
}

interface PortfolioGridProps {
  items: PortfolioCard[];
}

export function PortfolioGrid({ items }: PortfolioGridProps) {
  const refs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // On touch / small screens, reveal the card whose midpoint sits in the
  // central band of the viewport (mirrors the original behaviour).
  useEffect(() => {
    const updateActiveCard = () => {
      if (window.innerWidth > 767) {
        setActiveIndex(null);
        return;
      }
      const vh = window.innerHeight;
      const top = vh * 0.3;
      const bottom = vh * 0.8;
      const next = refs.current.findIndex(el => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        const mid = (r.top + r.bottom) / 2;
        return mid > top && mid < bottom;
      });
      setActiveIndex(next === -1 ? null : next);
    };

    updateActiveCard();
    window.addEventListener('scroll', updateActiveCard, { passive: true });
    window.addEventListener('resize', updateActiveCard);
    return () => {
      window.removeEventListener('scroll', updateActiveCard);
      window.removeEventListener('resize', updateActiveCard);
    };
  }, []);

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => {
        const active = activeIndex === index;
        return (
          <article
            key={item.title}
            ref={node => {
              refs.current[index] = node;
            }}
            data-reveal
            style={{ '--reveal-delay': `${(index % 3) * 90}ms` } as React.CSSProperties}
            className="group relative h-[380px] overflow-hidden rounded-[20px] bg-brand shadow-card"
          >
            {/* image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[600ms] ease-spring group-hover:scale-105"
              style={{ backgroundImage: `url('${item.image}')` }}
            />
            {/* persistent bottom gradient + title */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
            <h4 className="absolute bottom-5 left-6 right-6 z-[2] text-[22px] font-bold text-white transition-all duration-300 ease-spring group-hover:opacity-0">
              {item.title}
            </h4>

            {/* hover / active / focus reveal panel */}
            <div
              className={`pointer-events-none absolute inset-0 z-[3] flex flex-col justify-end bg-gradient-to-t from-ink via-ink/85 to-ink/20 p-7 transition-opacity duration-300 ease-spring group-focus-within:opacity-100 group-hover:opacity-100 ${
                active ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="mb-3 h-[3px] w-12 rounded-full bg-gradient-to-r from-secondary to-accent" />
              <h4 className="mb-3 text-[24px] font-bold text-white">
                {item.title}
              </h4>
              <p className="mb-6 text-[15px] leading-[1.5] text-white/75 line-clamp-4">
                {item.text}
              </p>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-6 py-3 text-[14px] font-bold uppercase tracking-[0.08em] text-white transition-all duration-200 ease-spring group-hover:bg-white group-hover:text-secondary">
                View Project
                <span aria-hidden>→</span>
              </span>
            </div>

            {/* whole-card link (clickable + keyboard focusable) */}
            <Link
              href={item.href}
              aria-label={`View ${item.title} project`}
              className="absolute inset-0 z-[4] rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-bright focus-visible:ring-offset-2"
            />
          </article>
        );
      })}
    </div>
  );
}
