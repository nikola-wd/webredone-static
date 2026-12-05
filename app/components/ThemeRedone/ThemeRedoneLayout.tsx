'use client';

import { useEffect, useState } from 'react';
import { ThemeRedoneHeader } from './ThemeRedoneHeader';
import { ThemeRedoneSidebar } from './ThemeRedoneSidebar';
import { SocialNewsletter } from './SocialNewsletter';
import { PageNavigation } from './PageNavigation';
import { useTheme } from '../../contexts/ThemeContext';

interface NavigationLink {
  text: string;
  href: string;
}

interface ThemeRedoneLayoutProps {
  children: React.ReactNode;
  currentPath?: string;
  prevLink?: NavigationLink;
  nextLink?: NavigationLink;
}

/**
 * Docs shell: sticky header (h-16) + sidebar that is exactly viewport-high
 * (scrolls internally) + fluid content column. Dark mode is scoped to this
 * wrapper via the `dark` class.
 */
export function ThemeRedoneLayout({
  children,
  currentPath,
  prevLink,
  nextLink,
}: ThemeRedoneLayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  // Close the mobile drawer whenever the page changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [currentPath]);

  // Lock page scroll behind the open mobile drawer.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <div id="tr-docs-top" className={isDarkMode ? 'dark' : undefined}>
      <div className="min-h-screen bg-mist text-slate-700 dark:bg-ink dark:text-slate-300">
        <ThemeRedoneHeader
          onMenuToggle={() => setIsMenuOpen(open => !open)}
          isMenuOpen={isMenuOpen}
          onThemeToggle={toggleTheme}
          isDarkMode={isDarkMode}
        />

        <div className="lg:grid lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
          <ThemeRedoneSidebar
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            currentPath={currentPath}
          />

          <div className="min-w-0 px-4 py-8 sm:px-6 md:px-10 md:py-12 xl:px-16">
            <div className="mx-auto w-full max-w-[1180px]">
              {children}

              <div id="newsletter" className="mt-12 scroll-mt-24">
                <SocialNewsletter
                  socialTitle="Follow us to stay updated"
                  newsletterTitle="Join Our Newsletter"
                  newsletterSubtitle="To get updates about Theme Redone"
                />
              </div>

              <div className="mt-10">
                <PageNavigation prevLink={prevLink} nextLink={nextLink} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
