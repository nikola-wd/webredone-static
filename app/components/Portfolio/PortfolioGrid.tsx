'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './PortfolioGrid.module.css';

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

  useEffect(() => {
    const updateActiveCard = () => {
      if (window.innerWidth > 767) {
        setActiveIndex(null);
        return;
      }

      const viewportHeight = window.innerHeight;
      const centerZoneTop = viewportHeight * 0.3;
      const centerZoneBottom = viewportHeight * 0.8;
      const nextIndex = refs.current.findIndex(element => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        const midpoint = (rect.top + rect.bottom) / 2;
        return midpoint > centerZoneTop && midpoint < centerZoneBottom;
      });

      setActiveIndex(nextIndex === -1 ? null : nextIndex);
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
    <div className={styles.portfolioWrap}>
      {items.map((item, index) => {
        const isActive = activeIndex === index;

        return (
          <article
            key={item.title}
            ref={node => {
              refs.current[index] = node;
            }}
            className={`${styles.item} ${isActive ? styles.highlight : ''}`}
          >
            <div
              className={styles.itemImg}
              style={{ backgroundImage: `url('${item.image}')` }}
            />
            <div className={styles.itemTxt}>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
              <Link href={item.href} className={styles.btn}>
                View Project
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
