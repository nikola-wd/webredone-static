import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

/** Frontmatter contract produced by the WP→MDX port. */
export interface BlogPostMeta {
  slug: string;
  title: string;
  metaDescription: string;
  heading: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  readingTime: string;
  author: string;
  headline: string;
  wordCount: number;
  datePublished: string;
  dateModified: string;
  displayDate: string;
  image: {
    url: string;
    local: string;
    width: number;
    height: number;
    type: string;
    caption: string;
  };
  /**
   * Live Yoast sometimes uses a DIFFERENT image in the schema graph than in
   * og:image (starter-theme post). Optional override for the ImageObject
   * node + thumbnailUrl fields.
   */
  schemaImage?: {
    url: string;
    width: number;
    height: number;
    caption?: string;
  };
  /**
   * Live Yoast data quirk (use-react post): several graph @ids/targets point
   * at a stale sibling post URL. Set to replicate live byte-for-byte.
   */
  schemaRefUrl?: string;
}

export interface BlogPost extends BlogPostMeta {
  /** raw MDX body (no frontmatter) */
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'app', 'data', 'blog');

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .filter(d => fs.existsSync(path.join(BLOG_DIR, d.name, 'index.mdx')))
    .map(d => d.name);
}

export function getPost(slug: string): BlogPost | null {
  const file = path.join(BLOG_DIR, slug, 'index.mdx');
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  return { ...(data as BlogPostMeta), content };
}

/** All posts, newest first (live archive order). */
export function getAllPosts(): BlogPost[] {
  return getAllPostSlugs()
    .map(slug => getPost(slug))
    .filter((p): p is BlogPost => Boolean(p))
    .sort(
      (a, b) =>
        new Date(b.datePublished).getTime() -
        new Date(a.datePublished).getTime()
    );
}
