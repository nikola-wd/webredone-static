import { notFound } from 'next/navigation';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import { ThemeRedoneLayout } from '@/app/components/ThemeRedone/ThemeRedoneLayout';
import { CodeBlock } from '@/app/components/ThemeRedone/CodeBlock';
import { Section } from '@/app/components/ThemeRedone/Section';
import { ImageWithCaption } from '@/app/components/ThemeRedone/ImageWithCaption';
import { HighlightBox } from '@/app/components/ThemeRedone/HighlightBox';
import { ComparisonTable } from '@/app/components/ThemeRedone/ComparisonTable';
import { SocialNewsletter } from '@/app/components/ThemeRedone/SocialNewsletter';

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
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-4xl font-bold my-6 text-[#162838]" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-3xl font-semibold my-4 text-[#162838]" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-2xl font-semibold my-3 text-[#162838]" {...props} />
  ),
  h4: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className="text-xl font-semibold my-2 text-[#162838]" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-[#7c7c7c] leading-relaxed my-4" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-bold text-[#162838]" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-inside my-4 text-[#7c7c7c]" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-inside my-4 text-[#7c7c7c]" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="my-1" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="border-l-4 border-[#1d81cc] pl-4 my-4 italic text-[#7c7c7c]"
      {...props}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="bg-[#f2edf5] px-2 py-1 rounded text-sm font-mono text-[#162838]"
      {...props}
    />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className="bg-[#162838] text-white p-4 rounded-lg overflow-x-auto my-4"
      {...props}
    />
  ),
  img: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <div className="relative w-full my-6 rounded-lg overflow-hidden shadow-2xl border border-gray-200/30 dark:border-gray-700/30 group">
      {/* Image Header with 3 dots */}
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
      </div>

      <Image
        width={800}
        height={600}
        className="w-full h-auto rounded-lg"
        src={src || ''}
        alt={alt || ''}
        {...(props as Omit<
          React.ComponentProps<typeof Image>,
          'src' | 'alt' | 'width' | 'height' | 'className'
        >)}
      />
    </div>
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-[#1d81cc] hover:text-[#162838] underline" {...props} />
  ),
  CodeBlock,
  Section,
  ImageWithCaption,
  HighlightBox,
  ComparisonTable,
  SocialNewsletter,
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

  return await getAllMdxFiles(dir);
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

  const currentPath = `/theme-redone/${slugPath.join('/')}`;

  return (
    <ThemeRedoneLayout
      currentPath={currentPath}
      prevLink={frontmatter.prevLink}
      nextLink={frontmatter.nextLink}
    >
      <article className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-3xl shadow-2xl border border-gray-200/30 dark:border-gray-700/30 overflow-hidden mx-auto">
        {/* Breadcrumbs */}
        {frontmatter.breadcrumbs && frontmatter.breadcrumbs.length > 0 && (
          <nav className="px-8 py-6 border-b border-gray-200/30 dark:border-gray-700/30 bg-gradient-to-r from-gray-50/90 to-gray-100/90 dark:from-gray-800/90 dark:to-gray-900/90 backdrop-blur-md">
            <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              {frontmatter.breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center">
                  {index > 0 && <span className="mx-3 text-gray-400">/</span>}
                  {index === frontmatter.breadcrumbs.length - 1 ? (
                    <span className="text-[#162838] dark:text-white font-bold text-base">
                      {crumb.name}
                    </span>
                  ) : (
                    <a
                      href={crumb.href}
                      className="hover:text-[#1d81cc] transition-all duration-300 hover:scale-105 font-medium"
                    >
                      {crumb.name}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Hero Section */}
        {frontmatter.heroText && (
          <section className="px-8 py-16 bg-gradient-to-br from-gray-50/90 to-white/90 dark:from-gray-800/90 dark:to-gray-900/90 backdrop-blur-sm">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#162838] dark:text-white mb-8 leading-tight">
                {frontmatter.heroText}
              </h1>
              {frontmatter.heroImage && (
                <div className="relative w-full max-w-4xl mx-auto h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src={frontmatter.heroImage}
                    alt={frontmatter.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {/* Content Sections */}
        {frontmatter.sections && frontmatter.sections.length > 0 && (
          <div className="px-8 py-16">
            {frontmatter.sections.map((section, idx) => (
              <section key={idx} className="mb-16 last:mb-0">
                {section.title && (
                  <h2 className="text-3xl font-bold text-[#162838] dark:text-white mb-6 mt-16 border-l-4 border-[#1d81cc] pl-4">
                    {section.title}
                  </h2>
                )}

                {section.type === 'text-image' &&
                  section.text &&
                  section.image && (
                    <div className="grid md:grid-cols-2 gap-6 items-center">
                      <div className="prose prose-lg max-w-none">
                        <p className="text-[#7c7c7c] leading-relaxed">
                          {section.text}
                        </p>
                      </div>
                      <div className="relative h-[250px]">
                        <Image
                          src={section.image.url}
                          alt={section.image.alt}
                          fill
                          className="rounded-lg object-cover"
                        />
                      </div>
                    </div>
                  )}

                {section.type === 'text-only' && section.text && (
                  <div className="prose prose-lg max-w-none">
                    <p className="text-[#7c7c7c] leading-relaxed">
                      {section.text}
                    </p>
                  </div>
                )}

                {section.type === 'image-only' && section.image && (
                  <div className="relative h-[300px] md:h-[400px]">
                    <Image
                      src={section.image.url}
                      alt={section.image.alt}
                      fill
                      className="rounded-lg object-cover"
                    />
                  </div>
                )}

                {section.type === 'code' && section.code && (
                  <div className="bg-[#162838] text-white p-4 rounded-lg overflow-x-auto">
                    <pre className="text-sm">
                      <code
                        className={
                          section.language ? `language-${section.language}` : ''
                        }
                      >
                        {section.code}
                      </code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* MDX Content */}
        {content && (
          <div className="px-8 py-16 border-t border-gray-200/30 dark:border-gray-700/30">
            <div className="prose prose-lg max-w-none prose-headings:text-[#162838] prose-headings:dark:text-white prose-headings:font-bold prose-headings:mt-16 prose-h1:mt-20 prose-h2:mt-16 prose-h3:mt-12 prose-h4:mt-10 prose-h5:mt-8 prose-h6:mt-6 prose-p:text-gray-700 prose-p:dark:text-gray-300 prose-p:leading-relaxed prose-a:text-[#1d81cc] prose-a:no-underline hover:prose-a:underline prose-strong:text-[#162838] prose-strong:dark:text-white prose-code:text-[#1d81cc] prose-code:bg-gray-100 prose-code:dark:bg-gray-800 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 prose-pre:dark:bg-gray-800">
              <MDXRemote source={content} components={mdxComponents} />
            </div>
          </div>
        )}

        {/* Tags */}
        {frontmatter.tags && frontmatter.tags.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex flex-wrap gap-2">
              {frontmatter.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-[#1d81cc] text-white px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </ThemeRedoneLayout>
  );
}
