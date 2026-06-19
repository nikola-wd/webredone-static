'use client';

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

function SidebarItemComponent({
  item,
  currentPath,
  level = 0,
}: SidebarItemComponentProps) {
  const isActive = currentPath === item.href;
  const hasChildren = item.children && item.children.length > 0;

  // Static tree: always open, no dropdown state

  const isParentActive =
    hasChildren &&
    item.children?.some(
      child =>
        currentPath === child.href ||
        child.children?.some(grandChild => currentPath === grandChild.href)
    );

  // No icons in reverted version

  return (
    <li className="relative">
      {item.href ? (
        <Link
          href={item.href}
          className={`group block px-4 py-3 text-sm transition-all duration-300 relative rounded-xl mx-2 ${
            isActive
              ? 'bg-gradient-to-r from-[#1d81cc] to-blue-600 text-white shadow-lg transform scale-[1.02]'
              : item.isHighlighted
                ? 'text-[#1d81cc] hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 dark:text-blue-400 dark:hover:bg-blue-900/20 hover:shadow-md hover:scale-[1.01]'
                : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover:text-[#162838] dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white hover:shadow-md hover:scale-[1.01]'
          }`}
          style={{ paddingLeft: `${16 + level * 20}px` }}
        >
          {/* Tree connector lines using Tailwind */}
          {level > 0 && (
            <>
              {/* Vertical line from parent */}
              <div
                className="absolute left-0 top-0 bottom-0 w-px bg-gray-300 dark:bg-gray-600"
                style={{ left: `${16 + (level - 1) * 20 + 8}px` }}
              />
              {/* Horizontal line to item */}
              <div
                className="absolute top-1/2 w-2 h-px bg-gray-300 dark:bg-gray-600 -translate-y-1/2"
                style={{ left: `${16 + (level - 1) * 20 + 8}px` }}
              />
            </>
          )}
          <span className="block">{item.title}</span>
        </Link>
      ) : (
        <div
          className={`px-4 py-3 text-sm font-bold relative rounded-xl mx-2 transition-all duration-300 ${
            isParentActive
              ? 'text-[#1d81cc] dark:text-blue-400 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 shadow-md'
              : 'text-gray-900 dark:text-white'
          }`}
          style={{ paddingLeft: `${16 + level * 20}px` }}
        >
          {/* Tree connector lines using Tailwind */}
          {level > 0 && (
            <>
              {/* Vertical line from parent */}
              <div
                className="absolute left-0 top-0 bottom-0 w-px bg-gray-300 dark:bg-gray-600"
                style={{ left: `${16 + (level - 1) * 20 + 8}px` }}
              />
              {/* Horizontal line to item */}
              <div
                className="absolute top-1/2 w-2 h-px bg-gray-300 dark:bg-gray-600 -translate-y-1/2"
                style={{ left: `${16 + (level - 1) * 20 + 8}px` }}
              />
            </>
          )}
          <span className="block">{item.title}</span>
        </div>
      )}

      {hasChildren && (
        <ul className="relative">
          {item.children?.map((child, index) => (
            <SidebarItemComponent
              key={index}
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
  currentPath?: string;
}

const sidebarData: SidebarItem[] = [
  {
    title: 'Intro',
    href: '/theme-redone',
  },
  {
    title: 'Getting Started',
    href: '/theme-redone/getting-started',
  },
  {
    title: 'What problems does theme_redone solve?',
    href: '/theme-redone/what-problems-does-theme-redone-solve',
  },
  {
    title: 'Files Structure',
    href: '/theme-redone/files-structure',
  },
  {
    title: 'Assets Folder',
    href: '/theme-redone/assets-folder',
  },
  {
    title: 'Why Latte as a Templating Engine',
    href: '/theme-redone/why-latte-as-a-templating-engine',
  },
  {
    title: 'WordPress Template Files',
    href: '/theme-redone/wordpress-template-files',
  },
  {
    title: 'MVC Structure Approach',
    href: '/theme-redone/mvc-structure-approach',
  },
  {
    title: 'Header & Footer Files',
    href: '/theme-redone/header-footer-files',
  },
  {
    title: 'Partials',
    href: '/theme-redone/partials',
  },
  {
    title: 'Theme Functions',
    href: '/theme-redone/theme-functions',
    children: [
      {
        title: 'tr_a',
        href: '/theme-redone/theme-functions/tr_a-link-helper',
      },
      {
        title: 'tr_is_ie',
        href: '/theme-redone/theme-functions/tr_is_ie',
      },
      {
        title: 'tr_hex_to_rgb',
        href: '/theme-redone/theme-functions/tr_hex_to_rgb',
      },
      {
        title: 'tr_social_share',
        href: '/theme-redone/theme-functions/tr_social_share',
      },
      {
        title: 'tr_get_soc_name',
        href: '/theme-redone/theme-functions/tr_get_soc_name',
      },
      {
        title: 'tr_get_media',
        href: '/theme-redone/theme-functions/tr_get_media',
      },
      {
        title: 'tr_posted_on',
        href: '/theme-redone/theme-functions/tr_posted_on',
      },
      {
        title: 'tr_posted_by',
        href: '/theme-redone/theme-functions/tr_posted_by',
      },
    ],
  },
  {
    title: 'Important Disclaimer',
    href: '/theme-redone/important-disclaimer',
    isHighlighted: true,
  },
  {
    title: 'Gutenberg Blocks Framework',
    href: '/theme-redone/gutenberg-blocks-framework',
    children: [
      {
        title: 'What is a Gutenberg Block',
        href: '/theme-redone/gutenberg-blocks-framework/what-is-a-gutenberg-block',
      },
      {
        title: 'Block Structure',
        href: '/theme-redone/gutenberg-blocks-framework/block-structure',
        children: [
          {
            title: 'model.json file',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/model-json',
          },
          {
            title: 'controller.php',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/controller-php',
          },
          {
            title: 'EditMain.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/editmain-js',
          },
          {
            title: 'EditSidebar.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/editsidebar-js',
          },
          {
            title: 'view.latte',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/view-latte',
          },
          {
            title: 'View.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/view-js',
          },
          {
            title: 'frontend.scss',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/frontend-scss',
          },
          {
            title: 'frontend.js',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/frontend-js',
          },
          {
            title: '_editor.scss',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/_editor-scss',
          },
          {
            title: 'example.jpg',
            href: '/theme-redone/gutenberg-blocks-framework/block-structure/example-jpg',
          },
        ],
      },
      {
        title: 'Field Types',
        href: '/theme-redone/gutenberg-blocks-framework/field-types',
        children: [
          {
            title: 'Text',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/text',
          },
          {
            title: 'Freeform',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/freeform',
          },
          {
            title: 'Number',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/number',
          },
          {
            title: 'Range',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/range',
          },
          {
            title: 'DateTime Field Type',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/datetime',
          },
          {
            title: 'Checkbox',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/checkbox',
          },
          {
            title: 'Toggle',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/toggle',
          },
          {
            title: 'Select',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/select',
          },
          {
            title: 'Color Picker',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/color-picker',
          },
          {
            title: 'Image',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/image',
          },
          {
            title: 'Video',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/video',
          },
          {
            title: 'CTA',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/cta',
          },
          {
            title: 'Object Selector',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/object-selector',
          },
          {
            title: 'Repeater',
            href: '/theme-redone/gutenberg-blocks-framework/field-types/repeater',
          },
        ],
      },
      {
        title: 'TRB CLI',
        href: '/theme-redone/gutenberg-blocks-framework/trb-cli',
        isHighlighted: true,
      },
      {
        title: 'Single Block Creation Process',
        href: '/theme-redone/gutenberg-blocks-framework/single-block-creation-process',
      },
      {
        title: 'Premade Blocks',
        href: '/theme-redone/gutenberg-blocks-framework/premade-blocks',
      },
    ],
  },
  {
    title: 'Simple Grid System',
    href: '/theme-redone/simple-grid-system',
  },
  {
    title: 'Javascript UI Elements & Classes',
    href: '/theme-redone/javascript-ui-elements-classes',
  },
  {
    title: 'Lazy Loading',
    href: '/theme-redone/lazy-loading',
  },
  {
    title: 'SVG Handling',
    href: '/theme-redone/svg-handling',
  },
  {
    title: 'SCSS and JS compilation/bundling',
    href: '/theme-redone/scss-and-js-compilation-bundling',
  },
  {
    title: 'Debugging & Tracy',
    href: '/theme-redone/debugging-tracy',
  },
  {
    title: 'Plans for the Future',
    href: '/theme-redone/plans-for-the-future',
  },
  {
    title: 'Support',
    href: '/theme-redone/support',
  },
];

export function ThemeRedoneSidebar({
  isOpen,
  currentPath,
}: ThemeRedoneSidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 h-full w-80 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-r border-gray-200/50 dark:border-gray-700/50 z-50 transform transition-all duration-300 ease-in-out shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:top-0 md:shadow-none`}
      >
        <nav className="h-full overflow-y-auto py-8 relative">
          {/* Subtle gradient frame */}
          <div className="pointer-events-none absolute inset-0 rounded-none ring-1 ring-black/5 dark:ring-white/5" />
          <div className="px-6 mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-8 bg-gradient-to-b from-[#1d81cc] to-blue-600 rounded-full"></div>
              <h2 className="text-sm font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Documentation
              </h2>
            </div>
          </div>
          <ul className="space-y-2 px-4">
            {sidebarData.map((item, index) => (
              <SidebarItemComponent
                key={index}
                item={item}
                currentPath={currentPath}
              />
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
