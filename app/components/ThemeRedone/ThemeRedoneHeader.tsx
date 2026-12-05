'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Menu, X, Mail, Sun, Moon } from 'lucide-react';
import { LogoWhite } from '../SVG/LogoWhite';

interface ThemeRedoneHeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
  onThemeToggle: () => void;
  isDarkMode: boolean;
}

const iconBtn =
  'inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white';

export function ThemeRedoneHeader({
  onMenuToggle,
  isMenuOpen,
  onThemeToggle,
  isDarkMode,
}: ThemeRedoneHeaderProps) {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-ink/90">
      <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center"
          aria-label="Web Redone Logo - Go to homepage"
        >
          {/* Dark-text logo on light header, white wordmark on dark header */}
          <Image
            src="/img/webredone-custom-wordpress-development-logo.webp"
            alt="WebRedone - Custom WordPress Development Studio"
            width={170}
            height={40}
            priority
            className="h-9 w-auto dark:hidden"
          />
          <LogoWhite className="hidden h-9 w-auto dark:block" width={152} />
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="#newsletter"
            className="mr-2 hidden text-sm font-medium text-slate-600 transition-colors hover:text-brand dark:text-slate-300 dark:hover:text-white md:inline"
          >
            Newsletter
          </Link>

          <a
            href="mailto:contact@webredone.com"
            className={`${iconBtn} max-sm:hidden`}
            aria-label="Email us"
          >
            <Mail className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={onThemeToggle}
            className={iconBtn}
            aria-label={
              isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'
            }
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          <button
            type="button"
            className={`${iconBtn} max-sm:hidden`}
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onMenuToggle}
            className={`${iconBtn} lg:hidden`}
            aria-label={
              isMenuOpen
                ? 'Close documentation menu'
                : 'Open documentation menu'
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
