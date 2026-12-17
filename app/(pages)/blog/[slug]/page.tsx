import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { MDX_OPTIONS } from '@/app/lib/mdxOptions';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import { MdxLink } from '@/app/components/MdxLink';
import { getAllPostSlugs, getPost } from '@/app/lib/blog';
import { buildPostMetadata, PostSchemaGraph } from '@/app/lib/seo';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPostSlugs().map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return {
      title: 'Not Found',
      description: 'The page you are looking for does not exist.',
    };
  }
  return buildPostMetadata(post);
}

const mdxComponents = {
  a: MdxLink,
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // Content images come from the port with known-good local paths.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      alt={props.alt ?? ''}
      loading="lazy"
      className="my-10 h-auto w-full rounded-[16px] shadow-soft"
    />
  ),
  iframe: (props: React.IframeHTMLAttributes<HTMLIFrameElement>) => (
    <span className="my-10 block overflow-hidden rounded-[16px] shadow-soft [aspect-ratio:16/9]">
      <iframe {...props} className="h-full w-full" />
    </span>
  ),
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="main-content bg-white">
      <PostSchemaGraph post={post} />

      {/* Article hero */}
      <section
        className="relative isolate overflow-hidden bg-ink-gradient pt-[140px] pb-[200px] text-white md:pt-[170px] md:pb-[240px]"
        role="banner"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-grid-light bg-[length:58px_58px] opacity-40 [mask-image:radial-gradient(circle_at_30%_30%,#000,transparent_72%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-[6%] top-[10%] h-[380px] w-[380px] rounded-full bg-secondary/25 blur-[120px]"
          aria-hidden
        />
        <div className="container relative z-10">
          <ol
            className="mb-7 flex flex-wrap items-center gap-2 font-mono text-[13px] tracking-[0.12em] text-white/55"
            data-reveal
          >
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li className="text-accent/70">/</li>
            <li>
              <Link href="/blog/" className="transition-colors hover:text-white">
                Blog
              </Link>
            </li>
          </ol>
          <h1
            className="max-w-[900px] text-balance text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-[1.06] text-white"
            data-reveal
            style={{ '--reveal-delay': '90ms' } as React.CSSProperties}
          >
            {post.heading}
          </h1>
          <p
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] tracking-[0.08em] text-white/60"
            data-reveal
            style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
          >
            <time dateTime={post.datePublished}>{post.displayDate}</time>
            <span className="text-accent/70">•</span>
            <span>{post.readingTime} read</span>
          </p>
        </div>
      </section>

      {/* Featured image overlapping the hero */}
      <div className="container relative z-10 -mt-[150px] md:-mt-[180px]">
        <div
          className="mx-auto max-w-[1000px] overflow-hidden rounded-[20px] shadow-lift"
          data-reveal="zoom"
        >
          <Image
            src={post.image.local}
            alt={post.image.caption || post.heading}
            width={post.image.width}
            height={post.image.height}
            priority
            sizes="(min-width: 1040px) 1000px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      {/* Body */}
      <article className="bg-white py-[60px] md:py-[80px]">
        <div
          className="container prose prose-lg mx-auto max-w-[780px]
          prose-headings:font-display prose-headings:font-bold prose-headings:tracking-[-0.02em] prose-headings:text-brand
          prose-p:text-[color:var(--muted)] prose-p:leading-[1.7]
          prose-li:text-[color:var(--muted)]
          prose-a:text-secondary prose-a:decoration-secondary/40 prose-a:underline-offset-4 hover:prose-a:text-brand
          prose-strong:text-brand
          prose-blockquote:border-l-secondary prose-blockquote:text-brand/80
          prose-code:rounded prose-code:bg-mist prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.9em] prose-code:text-brand prose-code:before:content-none prose-code:after:content-none
          prose-pre:rounded-[14px] prose-pre:bg-ink prose-pre:shadow-soft
          [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit"
        >
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={MDX_OPTIONS}
          />
        </div>
      </article>

      <ContactCTA />
    </main>
  );
}
