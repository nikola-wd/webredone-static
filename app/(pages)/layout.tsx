import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Hanken_Grotesk, Sora, JetBrains_Mono } from 'next/font/google';
import '../globals.css';
import { MainMenu } from '../components/layout/MainMenu';
import { Footer } from '../components/layout/Footer';
import { ThemeProvider } from '../contexts/ThemeContext';
import { RevealManager } from '../components/RevealManager';

// Body / UI — refined modern grotesk with quiet character
const hanken = Hanken_Grotesk({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

// Display / headings — distinctive geometric grotesk
const sora = Sora({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

// Technical mono accents — reinforces the developer identity
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://webredone.com'),
  title: 'Full Stack Web Design & Development Agency - Web Redone',
  description:
    'Full Stack Web Development Agency specialized in crafting custom web solutions: Custom WordPress Gutenberg Websites, Node & React Apps.',
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    locale: 'en_US',
    type: 'website',
    siteName: 'Web Redone',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@webredone',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${hanken.variable} ${sora.variable} ${jetbrainsMono.variable} font-primary antialiased`}
      >
        {/* Enable scroll-reveal only when JS is present, before first paint,
            so no-JS visitors and crawlers always see fully visible content. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <ThemeProvider>
          <RevealManager />
          <MainMenu />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
