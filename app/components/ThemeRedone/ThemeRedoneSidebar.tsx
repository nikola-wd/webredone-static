'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface SidebarItem {
  title: string;
  href?: string;
  children?: SidebarItem[];
  isHighlighted?: boolean;
}

interface SidebarItemComponentProps {
  item: SidebarItem;
  currentPath?: string;
  level?: number;
}

/** Trailing-slash-insensitive path compare (site uses trailingSlash: true). */
const samePath = (a?: string, b?: string) =>
  !!a && !!b && a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

function SidebarItemComponent({
  item,
  currentPath,
  level = 0,
}: SidebarItemComponentProps) {
  const isActive = samePath(currentPath, item.href);
  const hasChildren = !!item.children?.length;

  return (
    <li>
      {item.href ? (
        <Link
          href={item.href}
          aria-current={isActive ? 'page' : undefined}
          className={`block rounded-lg px-3 py-2 text-[14px] leading-snug transition-colors ${
            isActive
              ? 'bg-[#176bab] font-semibold text-white shadow-[0_8px_20px_-10px_rgba(23,107,171,0.8)]'
              : item.isHighlighted
                ? 'font-medium text-[#176bab] hover:bg-secondary/10 dark:text-blue-bright dark:hover:bg-white/5'
                : 'text-slate-600 hover:bg-slate-100 hover:text-brand dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
          }`}
        >
          {item.title}
        </Link>
      ) : (
        <span className="block px-3 py-2 text-[14px] font-semibold text-brand dark:text-white">
          {item.title}
        </span>
      )}

      {hasChildren && (
        <ul
          className={`mt-1 space-y-0.5 border-l border-slate-200 pl-3 dark:border-white/10 ${
            level === 0 ? 'ml-3' : 'ml-2'
          }`}
        >
          {item.children?.map(child => (
            <SidebarItemComponent
              key={child.title}
              item={child}
              level={level + 1}
              currentPath={currentPath}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

interface ThemeRedoneSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath?: string;
}

const sidebarData: SidebarItem[] = [
  {
    title: 'Intro',
    href: '/theme-redone/',
  },
  {
    title: 'Getting Started',
    href: '/theme-redone/getting-started/',
  },
  {
    title: 'What problems does theme_redone solve?',
    href: '/theme-redone/what-problems-does-theme-redone-solve/',
  },
  {
    title: 'Files Structure',
    href: '/theme-redone/files-structure/',
  },
  {
    title: 'Assets Folder',
    href: '/theme-redone/assets-folder/',
  },
  {
    title: 'Why Latte as a Templating Engine',
    href: '/theme-redone/why-latte-as-a-templating-engine/',
  },
  {
    title: 'WordPress Template Files',
    href: '/theme-redone/wordpress-template-files/',
  },
  {
    title: 'MVC Structure Approach',
    href: '/theme-redone/mvc-structure-approach/',
  },
  {
    title: 'Header & Footer Files',
    href: '/theme-redone/header-footer-files/',
  },
  {
    title: 'Partials',
    href: '/theme-redone/partials/',
  },
  {
    title: 'Theme Functions',
    href: '/theme-redone/theme-functions/',
    children: [
      {
        title: 'tr_a',
        href: '/theme-redone/theme-functions/tr_a-link-helper/',
      },
      {
        title: 'tr_is_ie',
        href: '/theme-redone/theme-functions/tr_is_ie/',
      },
      {
        title: 'tr_hex_to_rgb',
        href: '/theme-redone/theme-functions/tr_hex_to_rgb/',
      },
      {
        title: 'tr_social_share',
        href: '/theme-redone/theme-functions/tr_social_share/',
      },
      {
        title: 'tr_get_soc_name',
        href: '/theme-redone/theme-functions/tr_get_soc_name/',
      },
      {
        title: 'tr_get_media',
        href: '/theme-redone/theme-functions/tr_get_media/',
      },
      {
        title: 'tr_posted_on',
        href: '/theme-redone/theme-functions/tr_posted_on/',
      },
      {
        title: 'tr_posted_by',
        href: '/theme-redone/theme-functions/tr_posted_by/',
      },
    ],
  },
  {
    title: 'Important Disclaimer',
    href: '/theme-redone/important-disclaimer/',
    isHighlighted: true,
  },
  {
    title: 'Gutenberg Blocks Framework',
    href: '/theme-redone/gutenberg-blocks-framework/',
    children: [
      {
        title: 'What is a Gutenberg Block',
        href: '/theme-redone/gutenberg-blocks-framework/what-is-a-gutenberg-block/',
      },
      {
        title: 'Block Structure',
        href: '/theme-redone/gutenberg-blocks-framework/block-structure/',
        children: [
          {
            title: 'model.json file',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/model-json/',
          },
          {
            title: 'controller.php',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/controller-php/',
          },
          {
            title: 'EditMain.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/editmain-js/',
          },
          {
            title: 'EditSidebar.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/editsidebar-js/',
          },
          {
            title: 'view.latte',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/view-latte/',
          },
          {
            title: 'View.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/view-js/',
          },
          {
            title: 'frontend.scss',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/frontend-scss/',
          },
          {
            title: 'frontend.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/frontend-js/',
          },
          {
            title: '_editor.scss',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/_editor-scss/',
          },
          {
            title: 'example.jpg',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/example-jpg/',
          },
        ],
      },
      {
        title: 'Field Types',
        href: '/theme-redone/gutenberg-blocks-framework/field-types/',
        children: [
          {
            title: 'Text',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/text/',
          },
          {
            title: 'Freeform',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/freeform/',
          },
          {
            title: 'Number',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/number/',
          },
          {
            title: 'Range',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/range/',
          },
          {
            title: 'DateTime Field Type',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/datetime/',
          },
          {
            title: 'Checkbox',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/checkbox/',
          },
          {
            title: 'Toggle',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/toggle/',
          },
          {
            title: 'Select',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/select/',
          },
          {
            title: 'Color Picker',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/color-picker/',
          },
          {
            title: 'Image',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/image/',
          },
          {
            title: 'Video',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/video/',
          },
          {
            title: 'CTA',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/cta/',
          },
          {
            title: 'Object Selector',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/object-selector/',
          },
          {
            title: 'Repeater',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/repeater/',
          },
        ],
      },
      {
        title: 'TRB CLI',
        href: '/theme-redone/gutenberg-blocks-framework/trb-cli/',
        isHighlighted: true,
      },
      {
        title: 'Single Block Creation Process',
        href: '/theme-redone/gutenberg-blocks-framework/single-block-creation-process/',
      },
      {
        title: 'Premade Blocks',
        href: '/theme-redone/gutenberg-blocks-framework/premade-blocks/',
      },
    ],
  },
  {
    title: 'Simple Grid System',
    href: '/theme-redone/simple-grid-system/',
  },
  {
    title: 'Javascript UI Elements & Classes',
    href: '/theme-redone/javascript-ui-elements-classes/',
  },
  {
    title: 'Lazy Loading',
    href: '/theme-redone/lazy-loading/',
  },
  {
    title: 'SVG Handling',
    href: '/theme-redone/svg-handling/',
  },
  {
    title: 'SCSS and JS compilation/bundling',
    href: '/theme-redone/scss-and-js-compilation-bundling/',
  },
  {
    title: 'Debugging & Tracy',
    href: '/theme-redone/debugging-tracy/',
  },
  {
    title: 'Plans for the Future',
    href: '/theme-redone/plans-for-the-future/',
  },
  {
    title: 'Support',
    href: '/theme-redone/support/',
  },
];

export function ThemeRedoneSidebar({
  isOpen,
  onClose,
  currentPath,
}: ThemeRedoneSidebarProps) {
  const navRef = useRef<HTMLElement>(null);
  // Scroll-edge shadows: shown only while there is more content that way.
  const [edges, setEdges] = useState({ top: false, bottom: false });

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const update = () => {
      const top = nav.scrollTop > 2;
      const bottom = nav.scrollTop + nav.clientHeight < nav.scrollHeight - 2;
      setEdges(prev =>
        prev.top === top && prev.bottom === bottom ? prev : { top, bottom }
      );
    };
    update();
    nav.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(nav);
    Array.from(nav.children).forEach(child => ro.observe(child));
    return () => {
      nav.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, []);

  // Keep the active entry visible inside the (independently scrolling) nav.
  useEffect(() => {
    // Scroll only the nav itself — scrollIntoView would also scroll the page.
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active) return;
    const top = active.offsetTop - nav.offsetTop;
    if (top < nav.scrollTop || top > nav.scrollTop + nav.clientHeight - 48) {
      nav.scrollTop = top - nav.clientHeight / 3;
    }
  }, [currentPath]);

  return (
    <>
      {/* Mobile overlay */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 top-16 z-40 bg-ink/50 backdrop-blur-sm transition-opacity lg:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/*
        Desktop: sticky, exactly viewport-high under the 4rem header; only the
        nav scrolls. Mobile: off-canvas drawer with the same internal scroll.
      */}
      <aside
        className={`fixed bottom-0 left-0 top-16 z-40 w-[300px] max-w-[85vw] border-r border-slate-200 bg-white transition-transform duration-300 ease-spring dark:border-white/10 dark:bg-[#0f1b27] lg:sticky lg:top-16 lg:z-auto lg:h-[calc(100vh-4rem)] lg:w-auto lg:max-w-none lg:translate-x-0 lg:bg-white/60 lg:dark:bg-transparent ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav
          ref={navRef}
          aria-label="Theme Redone documentation"
          className="h-full overflow-y-auto overscroll-contain px-4 py-6 [scrollbar-width:thin]"
        >
          <p className="mb-4 px-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-slate-600 dark:text-slate-400">
            Documentation
          </p>
          <ul className="space-y-0.5">
            {sidebarData.map(item => (
              <SidebarItemComponent
                key={item.title}
                item={item}
                currentPath={currentPath}
              />
            ))}
          </ul>
        </nav>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-slate-900/[0.14] to-transparent transition-opacity duration-200 dark:from-black/90 ${
            edges.top ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-900/[0.14] to-transparent transition-opacity duration-200 dark:from-black/90 ${
            edges.bottom ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </aside>
    </>
  );
}
