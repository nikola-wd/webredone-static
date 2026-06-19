import { notFound } from 'next/navigation';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import { ThemeRedoneLayout } from '@/app/components/ThemeRedone/ThemeRedoneLayout';
import { HeroVideo } from '@/app/components/ThemeRedone/HeroVideo';
import { ImagesSection } from '@/app/components/ThemeRedone/ImagesSection';
import { DescriptionSection } from '@/app/components/ThemeRedone/DescriptionSection';
import { FeaturesSection } from '@/app/components/ThemeRedone/FeaturesSection';
import { SocialNewsletter } from '@/app/components/ThemeRedone/SocialNewsletter';
import { GitHubLink } from '@/app/components/ThemeRedone/GitHubLink';
import { DependenciesSection } from '@/app/components/ThemeRedone/DependenciesSection';
import { InstallationSteps } from '@/app/components/ThemeRedone/InstallationSteps';
import { NoteSection } from '@/app/components/ThemeRedone/NoteSection';
import { ProblemSolutionSection } from '@/app/components/ThemeRedone/ProblemSolutionSection';
import { CodeBlock } from '@/app/components/ThemeRedone/CodeBlock';
import { PageNavigation } from '@/app/components/ThemeRedone/PageNavigation';

export interface ThemeRedoneImage {
  url: string;
  alt: string;
}

interface ThemeRedoneSection {
  type:
    | 'text-image'
    | 'text-only'
    | 'image-only'
    | 'code'
    | 'hero-video'
    | 'images'
    | 'description'
    | 'features'
    | 'social-newsletter';
  title?: string;
  text?: string;
  image?: ThemeRedoneImage;
  code?: string;
  language?: string;
  // Hero Video
  subtitle?: string;
  videoUrl?: string;
  features?: string[];
  // Images
  images?: string[];
  // Description
  content?: string;
  // Features
  featureItems?: Array<{ text: string; icon: string }>;
  // Social Newsletter
  socialTitle?: string;
  newsletterTitle?: string;
  newsletterSubtitle?: string;
  nextLink?: { text: string; href: string };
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
    <div className="relative w-full h-[400px] my-6">
      <Image
        src={src || ''}
        alt={alt || ''}
        fill
        className="rounded-lg object-cover"
        {...props}
      />
    </div>
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-[#1d81cc] hover:text-[#162838] underline" {...props} />
  ),
  // Add the custom components
  HeroVideo,
  ImagesSection,
  DescriptionSection,
  FeaturesSection,
  SocialNewsletter,
  GitHubLink,
  DependenciesSection,
  InstallationSteps,
  NoteSection,
  ProblemSolutionSection,
  CodeBlock,
  PageNavigation,
};

async function getThemeRedoneEntry(slugPath: string[] = []) {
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

export async function generateMetadata() {
  const entry = await getThemeRedoneEntry();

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

export default async function ThemeRedonePage() {
  const entry = await getThemeRedoneEntry();

  if (!entry) {
    notFound();
  }

  const { frontmatter, content } = entry;

  // Extract navigation information from frontmatter
  const prevLink = frontmatter.prevLink;
  const nextLink = frontmatter.nextLink;

  return (
    <ThemeRedoneLayout
      currentPath="/theme-redone"
      prevLink={prevLink}
      nextLink={nextLink}
    >
      <article className="bg-white dark:bg-gray-900 rounded-lg shadow-sm">
        {/* Breadcrumbs */}
        {frontmatter.breadcrumbs && frontmatter.breadcrumbs.length > 0 && (
          <nav className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <ol className="flex items-center space-x-2 text-sm text-[#7c7c7c] dark:text-gray-400">
              {frontmatter.breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center">
                  {index > 0 && <span className="mx-2">/</span>}
                  {index === frontmatter.breadcrumbs.length - 1 ? (
                    <span className="text-[#162838] dark:text-white font-medium">
                      {crumb.name}
                    </span>
                  ) : (
                    <a
                      href={crumb.href}
                      className="hover:text-[#1d81cc] dark:hover:text-blue-400"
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
          <section className="px-6 py-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#162838] dark:text-white mb-6">
                {frontmatter.heroText}
              </h1>
              {frontmatter.heroImage && (
                <div className="relative w-full max-w-4xl mx-auto h-[300px] md:h-[400px]">
                  <Image
                    src={frontmatter.heroImage}
                    alt={frontmatter.title}
                    fill
                    className="rounded-lg object-cover"
                    priority
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {/* MDX Content */}
        {content && (
          <div className="px-6 py-8 border-t border-gray-200">
            <div className="prose prose-lg max-w-none">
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
