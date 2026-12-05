import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/app/components/Sections/PageHero';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import { getAllPosts } from '@/app/lib/blog';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '@/app/lib/seo';

// Live /blog/ archive: dual WebPage+CollectionPage schema node, og:type
// article with og:title "Blog", but NO article:* meta.
const seo: PageSeo = {
  path: '/blog/',
  title: 'Blog - Web Redone',
  description:
    'Full Stack Web Development Agency specialized in crafting custom web solutions: Wordpress websites, e-commerce, Node, Laravel, Vue, Angular, React apps.',
  ogTitle: 'Blog',
  ogType: 'article',
  articleMeta: false,
  pageType: ['WebPage', 'CollectionPage'],
  datePublished: '2019-04-25T20:57:23+00:00',
  dateModified: '2019-09-23T03:05:37+00:00',
  breadcrumbs: [
    { name: 'Home', item: 'https://webredone.com/' },
    { name: 'Blog' },
  ],
};

export const metadata: Metadata = buildPageMetadata(seo);

// Live card format: "Dec 17, 2022" + " (Updated: Sep 2, 2022) " when the
// modified date falls on a different calendar day than the publish date.
function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export default function BlogArchivePage() {
  const posts = getAllPosts();

  return (
    <main className="main-content bg-white">
      <SchemaGraph {...seo} />
      <PageHero
        title="Blog"
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Blog', href: '/blog/' },
        ]}
      />

      <section className="bg-mist py-[90px] md:py-[110px]">
        <div className="container">
          <div className="grid gap-[40px] sm:grid-cols-2 lg:grid-cols-3 xl:gap-[50px]">
            {posts.map((post, i) => {
              const published = fmt(post.datePublished);
              const updated = fmt(post.dateModified);
              const showUpdated = updated !== published;
              return (
                <article
                  key={post.slug}
                  data-reveal
                  style={
                    { '--reveal-delay': `${(i % 3) * 90}ms` } as React.CSSProperties
                  }
                  className="group flex flex-col"
                >
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="relative mb-6 block aspect-[1.876/1] overflow-hidden rounded-[18px] bg-silver shadow-soft"
                    title={post.heading}
                    aria-label={`Read more about ${post.heading}`}
                  >
                    <Image
                      src={post.image.local}
                      alt=""
                      fill
                      sizes="(min-width: 1250px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 ease-spring group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-brand/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </Link>
                  <div>
                    <h3 className="mb-3 text-[21px] font-bold leading-[1.2] tracking-[-0.01em] text-brand transition-colors group-hover:text-secondary xl:text-[24px]">
                      <Link href={`/blog/${post.slug}/`} title={post.heading}>
                        {post.heading}
                      </Link>
                    </h3>
                    <p className="mb-0 font-mono text-[13px] tracking-[0.04em] text-[#8a97a3]">
                      <time dateTime={post.datePublished}>{published}</time>
                      {showUpdated && (
                        <span className="last-updated-on">
                          {' '}
                          (Updated: {updated}){' '}
                        </span>
                      )}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
