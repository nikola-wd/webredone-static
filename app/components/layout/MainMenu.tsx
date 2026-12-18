'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { classNames } from '@/app/utils/classNames';

const menuItems = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/about-us/', label: 'About Us' },
  { href: '/blog/', label: 'Blog' },
];

const isCurrent = (pathname: string, href: string) => {
  if (href === '/') return pathname === '/';
  const base = href.replace(/\/+$/, '');
  return pathname === base || pathname.startsWith(`${base}/`);
};

export const MainMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  // Theme Redone docs render their own app-style header (ThemeRedoneHeader);
  // the fixed marketing nav would otherwise sit underneath it.
  if (pathname.startsWith('/theme-redone')) return null;

  return (
    <header
      className={classNames(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-spring',
        scrolled
          ? 'border-b border-black/5 bg-white/80 shadow-[0_8px_30px_-12px_rgba(22,40,56,0.22)] backdrop-blur-xl'
          : 'border-b border-white/0 bg-white/55 backdrop-blur-md'
      )}
    >
      <div className="mx-auto flex max-w-[1620px] items-center justify-between px-5 py-3 md:px-8">
        <Link
          href="/"
          onClick={close}
          className="relative z-[60] flex w-[160px] items-center max-lg:w-[142px]"
          aria-label="Web Redone Logo - Go to homepage"
        >
          <Image
            src="/img/webredone-custom-wordpress-development-logo.webp"
            alt="WebRedone - Custom WordPress Development Studio"
            width={170}
            height={40}
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="main navigation"
        >
          {menuItems.map(item => {
            const active = isCurrent(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={classNames(
                  'group relative whitespace-nowrap px-3 py-2 text-[15px] font-medium tracking-[0.01em] transition-colors duration-200 lg:px-4',
                  active ? 'text-brand' : 'text-brand/70 hover:text-brand'
                )}
              >
                {item.label}
                <span
                  className={classNames(
                    'absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-gradient-to-r from-secondary to-accent transition-transform duration-300 ease-spring',
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  )}
                />
              </Link>
            );
          })}
          <Link
            href="/contact-us/"
            className="group ml-2 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(22,40,56,0.7)] transition-all duration-200 ease-spring hover:bg-secondary hover:shadow-glow lg:ml-3 lg:px-6"
          >
            Contact Us
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="relative z-[60] flex h-[26px] w-[34px] flex-col items-center justify-center gap-[6px] md:hidden"
          onClick={() => setIsOpen(o => !o)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span
            className={classNames(
              'block h-[3px] w-[30px] rounded-full bg-brand transition-all duration-300 ease-spring',
              isOpen && 'translate-y-[9px] rotate-45'
            )}
          />
          <span
            className={classNames(
              'block h-[3px] w-[30px] rounded-full bg-brand transition-all duration-300 ease-spring',
              isOpen && 'opacity-0'
            )}
          />
          <span
            className={classNames(
              'block h-[3px] w-[30px] rounded-full bg-brand transition-all duration-300 ease-spring',
              isOpen && '-translate-y-[9px] -rotate-45'
            )}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <button
        type="button"
        aria-hidden={!isOpen}
        tabIndex={-1}
        onClick={close}
        className={classNames(
          'fixed inset-0 z-40 bg-brand/40 backdrop-blur-sm transition-opacity duration-300 md:hidden',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
      />
      <nav
        className={classNames(
          'fixed right-0 top-0 z-50 flex h-[100dvh] w-[84%] max-w-[360px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-spring md:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        aria-label="mobile navigation"
      >
        <div className="h-[64px] shrink-0 border-b border-black/5" />
        <ul className="flex flex-1 flex-col gap-1 px-6 py-8">
          {menuItems.map(item => {
            const active = isCurrent(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className={classNames(
                    'flex items-center justify-between rounded-xl px-4 py-3.5 text-[19px] font-semibold transition-colors',
                    active
                      ? 'bg-mist text-secondary'
                      : 'text-brand hover:bg-mist'
                  )}
                >
                  {item.label}
                  <span className="text-secondary">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="px-6 pb-10">
          <Link
            href="/contact-us/"
            onClick={close}
            className="flex items-center justify-center gap-2 rounded-full bg-main-gradient px-6 py-4 text-[16px] font-semibold text-white shadow-glow"
          >
            Contact Us <span>→</span>
          </Link>
        </div>
      </nav>
    </header>
  );
};
