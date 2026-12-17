import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { MDX_OPTIONS } from '@/app/lib/mdxOptions';
import { MdxLink } from '@/app/components/MdxLink';
import { PageHero } from './PageHero';
import { SchemaGraph, type PageSeo } from '@/app/lib/seo';

export interface LegalMeta {
  slug: string;
  title: string;
  metaDescription: string;
  heading: string;
  ogTitle: string;
  datePublished: string;
  dateModified: string;
}

export function getLegalDoc(slug: string): { meta: LegalMeta; content: string } {
  const file = path.join(process.cwd(), 'app', 'data', 'legal', `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  return { meta: data as LegalMeta, content };
}

export function legalSeo(meta: LegalMeta): PageSeo {
  return {
    path: `/${meta.slug}/`,
    title: meta.title,
    description: meta.metaDescription,
    ogTitle: meta.ogTitle,
    ogType: 'article',
    datePublished: meta.datePublished,
    dateModified: meta.dateModified,
    breadcrumbs: [
      { name: 'Home', item: 'https://webredone.com/' },
      { name: meta.ogTitle },
    ],
  };
}

export function LegalPage({ slug }: { slug: string }) {
  const { meta, content } = getLegalDoc(slug);
  return (
    <main className="main-content bg-white">
      <SchemaGraph {...legalSeo(meta)} />
      <PageHero
        title={meta.heading}
        crumbs={[
          { name: 'Home', href: '/' },
          { name: meta.ogTitle, href: `/${meta.slug}/` },
        ]}
      />
      <article className="bg-white py-[70px] md:py-[90px]">
        <div
          className="container prose prose-lg mx-auto max-w-[820px]
          prose-headings:font-display prose-headings:font-bold prose-headings:tracking-[-0.01em] prose-headings:text-brand
          prose-p:text-[color:var(--muted)] prose-p:leading-[1.7]
          prose-li:text-[color:var(--muted)]
          prose-a:text-secondary prose-a:decoration-secondary/40 prose-a:underline-offset-4 hover:prose-a:text-brand
          prose-strong:text-brand"
        >
          <MDXRemote
            source={content}
            components={{ a: MdxLink }}
            options={MDX_OPTIONS}
          />
        </div>
      </article>
    </main>
  );
}
