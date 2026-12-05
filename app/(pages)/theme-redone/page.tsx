import { notFound } from 'next/navigation';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { DocsArticle } from '@/app/components/ThemeRedone/DocsArticle';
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
      <DocsArticle
        breadcrumbs={frontmatter.breadcrumbs}
        content={content}
        components={mdxComponents}
      />
    </ThemeRedoneLayout>
  );
}
