import Image from 'next/image';
import Link from 'next/link';

const posts = [
  {
    title:
      'Cloudflare Pages vs Workers: which one to use, and is Pages deprecated?',
    href: '/blog/cloudflare-pages-vs-workers/',
    image:
      '/img/blog/cloudflare-pages-vs-workers/cloudflare-pages-vs-workers-webredone.jpg',
    date: 'Dec 21, 2026',
    updated: '',
  },
  {
    title:
      'Types of generative AI and the AI tools for each: from ChatGPT to Tripo, Meshy and Nuance Labs',
    href: '/blog/types-of-generative-ai/',
    image:
      '/img/blog/types-of-generative-ai/types-of-generative-ai-webredone.jpg',
    date: 'Dec 21, 2026',
    updated: '',
  },
  {
    title:
      'Svelte vs SvelteKit: do you need SvelteKit? We measured the difference',
    href: '/blog/svelte-vs-sveltekit/',
    image: '/img/blog/svelte-vs-sveltekit/svelte-vs-sveltekit-webredone.jpg',
    date: 'Dec 18, 2026',
    updated: '',
  },
];

interface LatestBlogPostsProps {
  /** background tone for the section */
  tone?: 'white' | 'mist';
}

export const LatestBlogPosts = ({ tone = 'white' }: LatestBlogPostsProps) => {
  return (
    <section
      className={`more-blog-posts py-[90px] md:py-[120px] ${
        tone === 'mist' ? 'bg-mist' : 'bg-white'
      }`}
      aria-label="Latest Blog Posts Section"
    >
      <div className="container text-center">
        <h2 className="sec-title text-center" data-reveal>
          <span>Latest Blog Posts</span>
        </h2>
        <div className="grid gap-[40px] text-left md:grid-cols-3 xl:gap-[50px]">
          {posts.map((post, i) => (
            <article
              key={post.title}
              data-reveal
              style={{ '--reveal-delay': `${i * 110}ms` } as React.CSSProperties}
              className="group flex flex-col"
            >
              <Link
                href={post.href}
                className="relative mb-6 block aspect-[1.876/1] overflow-hidden rounded-[18px] bg-silver shadow-soft"
                title={post.title}
                aria-label={`Read more about ${post.title}`}
              >
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="(min-width: 720px) 33vw, 100vw"
                  className="object-cover transition duration-500 ease-spring group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-brand/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Link>
              <div>
                <h3 className="mb-3 text-[22px] font-bold leading-[1.2] tracking-[-0.01em] text-brand transition-colors group-hover:text-secondary xl:text-[26px]">
                  <Link href={post.href} title={post.title}>
                    {post.title}
                  </Link>
                </h3>
                <p className="mb-0 font-mono text-[13px] tracking-[0.04em] text-[#8a97a3]">
                  <time>{post.date}</time>
                  {post.updated && (
                    <span className="last-updated-on">{post.updated}</span>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
        <Link
          href="/blog/"
          className="group mx-auto mt-[60px] inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full bg-main-gradient px-[36px] py-[17px] text-[15px] font-bold uppercase tracking-[0.1em] text-white shadow-[0_18px_40px_-16px_rgba(29,129,204,0.7)] transition-all duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-glow"
        >
          Go to Blog
          <span className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </section>
  );
};
