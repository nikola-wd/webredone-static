import { ThemeRedoneLayout } from '@/app/components/ThemeRedone/ThemeRedoneLayout';

/**
 * Shared, persistent shell for every /theme-redone page. Living in a Next.js
 * layout (not inside each page) keeps the header + sidebar mounted across
 * docs navigations, so the sidebar's scroll position is preserved.
 */
export default function ThemeRedoneRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemeRedoneLayout>{children}</ThemeRedoneLayout>;
}
