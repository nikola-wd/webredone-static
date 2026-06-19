'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Menu, X, Mail, Sun, Moon } from 'lucide-react';

interface ThemeRedoneHeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
  onThemeToggle: () => void;
  isDarkMode: boolean;
}

export function ThemeRedoneHeader({
  onMenuToggle,
  isMenuOpen,
  onThemeToggle,
  isDarkMode,
}: ThemeRedoneHeaderProps) {
  return (
    <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/img/webredone-custom-wordpress-development-logo.webp"
                alt="WebRedone - Custom WordPress Development Studio"
                width={120}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Newsletter Link */}
            <Link
              href="#newsletter"
              className="text-slate-500 dark:text-slate-400 hover:text-[#162838] dark:hover:text-blue-300 text-sm font-medium transition-colors"
            >
              Newsletter
            </Link>

            {/* Email Icon */}
            <Link
              href="mailto:contact@webredone.com"
              className="p-2 text-gray-600 hover:text-[#162838] dark:text-white dark:hover:text-white transition-colors"
            >
              <Mail className="h-5 w-5" />
            </Link>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={onThemeToggle}
              className="p-2 text-gray-600 hover:text-[#162838] dark:text-white dark:hover:text-white transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Search Button */}
            <button className="p-2 text-gray-600 hover:text-[#162838] dark:text-white dark:hover:text-white transition-colors">
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile Dark/Light Mode Toggle */}
            <button
              onClick={onThemeToggle}
              className="p-2 text-gray-600 hover:text-[#162838] dark:text-white dark:hover:text-white transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            <button
              onClick={onMenuToggle}
              className="p-2 text-gray-600 hover:text-[#162838] dark:text-white dark:hover:text-white transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
