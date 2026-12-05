import { notFound } from 'next/navigation';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { PageNavigation } from '@/app/components/ThemeRedone/PageNavigation';
import { DocsArticle } from '@/app/components/ThemeRedone/DocsArticle';
import { CodeBlock } from '@/app/components/ThemeRedone/CodeBlock';
import { ImageWithCaption } from '@/app/components/ThemeRedone/ImageWithCaption';
import { HighlightBox } from '@/app/components/ThemeRedone/HighlightBox';
import { ComparisonTable } from '@/app/components/ThemeRedone/ComparisonTable';

export interface ThemeRedoneImage {
  url: string;
  alt: string;
}

interface ThemeRedoneSection {
  type: 'text-image' | 'text-only' | 'image-only' | 'code';
  title?: string;
  text?: string;
  image?: ThemeRedoneImage;
  code?: string;
  language?: string;
}

interface NavigationLink {
  text: string;
  href: string;
}

interface ThemeRedoneFrontmatter {
  slug: string;
  title: string;
  description: string;
  heroText?: string;
  heroImage?: string;
  breadcrumbs: {
    name: string;
    href: string;
  }[];
  sections?: ThemeRedoneSection[];
  publishedAt?: string;
  updatedAt?: string;
  tags?: string[];
  category?: string;
  prevLink?: NavigationLink;
  nextLink?: NavigationLink;
}

interface Props {
  params: Promise<{ slug: string[] }>;
}

const mdxComponents = {
  CodeBlock,
  ImageWithCaption,
  HighlightBox,
  ComparisonTable,
};

async function getThemeRedoneEntry(slugPath: string[]) {
  try {
    // Convert slug array to file path
    const filePath = path.join(
      process.cwd(),
      'app/data/theme-redone',
      ...slugPath,
      'index.mdx'
    );

    const source = await fs.readFile(filePath, 'utf8');
    const { data, content } = matter(source);

    return {
      frontmatter: data as ThemeRedoneFrontmatter,
      content,
    };
  } catch {
    // Try alternative file structure (single file instead of index.mdx)
    try {
      const filePath = path.join(
        process.cwd(),
        'app/data/theme-redone',
        ...slugPath,
        'page.mdx'
      );

      const source = await fs.readFile(filePath, 'utf8');
      const { data, content } = matter(source);

      return {
        frontmatter: data as ThemeRedoneFrontmatter,
        content,
      };
    } catch {
      return null;
    }
  }
}

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'app/data/theme-redone');

  async function getAllMdxFiles(
    dirPath: string,
    basePath: string[] = []
  ): Promise<{ slug: string[] }[]> {
    try {
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      const results: { slug: string[] }[] = [];

      for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);

        if (entry.isDirectory()) {
          const subResults = await getAllMdxFiles(fullPath, [
            ...basePath,
            entry.name,
          ]);
          results.push(...subResults);
        } else if (entry.name === 'index.mdx' || entry.name === 'page.mdx') {
          results.push({ slug: basePath });
        }
      }

      return results;
    } catch {
      return [];
    }
  }

  // Root index.mdx (empty slug) is served by theme-redone/page.tsx; a
  // catch-all [...slug] cannot be empty, so it would break `next build`.
  return (await getAllMdxFiles(dir)).filter(p => p.slug.length > 0);
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const slugPath = Array.isArray(slug) ? slug : [slug];

  const entry = await getThemeRedoneEntry(slugPath);

  if (!entry) {
    return {
      title: 'Theme Redone - Not Found',
      description: 'The page you are looking for does not exist.',
    };
  }

  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.description,
    openGraph: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.description,
      type: 'article',
      publishedTime: entry.frontmatter.publishedAt,
      modifiedTime: entry.frontmatter.updatedAt,
    },
  };
}

export default async function ThemeRedonePage(props: Props) {
  const { slug } = await props.params;
  const slugPath = Array.isArray(slug) ? slug : [slug];

  const entry = await getThemeRedoneEntry(slugPath);

  if (!entry) {
    notFound();
  }

  const { frontmatter, content } = entry;

  return (
    <>
      <DocsArticle
        breadcrumbs={frontmatter.breadcrumbs}
        content={content}
        components={mdxComponents}
      />
      <div className="mt-10">
        <PageNavigation
          prevLink={frontmatter.prevLink}
          nextLink={frontmatter.nextLink}
        />
      </div>
    </>
  );
}
