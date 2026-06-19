'use client';

import { useState } from 'react';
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

export function ThemeRedoneLayout({
  children,
  currentPath,
  prevLink,
  nextLink,
}: ThemeRedoneLayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDarkMode
          ? 'dark bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
          : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'
      }`}
    >
      <ThemeRedoneHeader
        onMenuToggle={handleMenuToggle}
        isMenuOpen={isMenuOpen}
        onThemeToggle={toggleTheme}
        isDarkMode={isDarkMode}
      />

      <div className="flex">
        <ThemeRedoneSidebar isOpen={isMenuOpen} currentPath={currentPath} />

        <main className="flex-1 lg:ml-80">
          <div className="max-w-5xl mx-auto px-6 py-16 lg:px-8">
            {children}

            {/* Social Newsletter Section - appears on every page */}
            <div className="mt-20">
              <SocialNewsletter
                socialTitle="Follow us to stay updated"
                newsletterTitle="Join Our Newsletter"
                newsletterSubtitle="To get updates about Theme Redone"
              />
            </div>

            {/* Page Navigation */}
            <div className="mt-16">
              <PageNavigation prevLink={prevLink} nextLink={nextLink} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
