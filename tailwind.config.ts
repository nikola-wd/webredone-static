import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';
import colors from 'tailwindcss/colors';
import type { PluginAPI } from 'tailwindcss/types/config';

export default {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      textShadow: {
        lg: '1px 1px 30px rgba(0, 0, 0, 0.15)',
      },
      fontFamily: {
        // Display / headings — Sora (loaded in layout)
        display: ['var(--font-display)', 'var(--font-body)', 'sans-serif'],
        // Body / UI — Hanken Grotesk
        primary: ['var(--font-body)', 'sans-serif'],
        secondary: ['var(--font-body)', 'sans-serif'],
        // Technical mono accents — JetBrains Mono
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'main-gradient': 'linear-gradient(135deg, #1d81cc 0%, #162838 55%)',
        'ink-gradient':
          'linear-gradient(160deg, #16314a 0%, #0e1c2b 60%, #0a1622 100%)',
        'dots-light':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle fill='%23ffffff' cx='4' cy='4' r='1' /%3E%3C/svg%3E%0A\")",
        'dots-dark':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Ccircle fill='%23817f8c' cx='4' cy='4' r='1' /%3E%3C/svg%3E%0A\")",
        // Subtle technical grid overlays
        grid: 'linear-gradient(to right, rgba(22,40,56,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,40,56,0.05) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        ink: '#0c1824',
        brand: '#162838',
        silver: '#f2edf5',
        mist: '#f5f7fa',
        secondary: '#1d81cc',
        'blue-bright': '#2f9be8',
        accent: '#ecf03a',
        success: '#5e7f2c',
        txt: '#7c7c7c',
        // Keep Tailwind's full gray scale (gray-50…950 — used heavily by the
        // theme-redone docs, incl. every dark: variant) and add the brand
        // light gray as the bare `gray` token. A plain string here would
        // REPLACE the whole scale and silently drop every gray-N class.
        gray: { ...colors.gray, DEFAULT: '#f5f5f5' },
      },
      transitionTimingFunction: {
        'cubic-in-out': 'cubic-bezier(0.65, 0.05, 0.36, 1)',
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        soft: '0 12px 40px -16px rgba(22, 40, 56, 0.22)',
        lift: '0 28px 70px -24px rgba(22, 40, 56, 0.34)',
        glow: '0 0 50px -8px rgba(47, 155, 232, 0.45)',
        'accent-glow': '0 0 50px -10px rgba(236, 240, 58, 0.5)',
        card: '0 1px 0 0 rgba(22,40,56,0.04), 0 18px 50px -28px rgba(22,40,56,0.30)',
      },
      keyframes: {
        'reveal-up': {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        'gradient-pan': 'gradient-pan 8s ease infinite',
        'glow-pulse': 'glow-pulse 5s ease-in-out infinite',
      },
      maxWidth: {
        container: '1470px',
      },
      // Plain strings (= min-width), not { min } objects: object screens make
      // Tailwind drop every max-* / min-* variant (e.g. footer max-[810px]:).
      screens: {
        md: '720px',
        lg: '1250px',
        xl: '1520px',
      },
    },
  },
  plugins: [
    typography,
    ({ addUtilities }: PluginAPI) => {
      addUtilities({
        '.text-shadow-lg': {
          textShadow: '1px 1px 30px rgba(0, 0, 0, 0.15)',
        },
      });
    },
  ],
} satisfies Config;
