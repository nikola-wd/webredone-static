import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedCanvasGrid } from '@/app/components/AnimatedCanvasGrid';
import { PortfolioGrid } from '@/app/components/Portfolio/PortfolioGrid';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import { portfolioCards } from '@/app/data/portfolio/caseStudies';

export const metadata: Metadata = {
  title: 'Portfolios Archive - Web Redone',
};

const posts = [
  {
    title: 'Web Hosting Explained: A Beginner’s Guide',
    href: '/blog/web-hosting-explained-a-beginners-guide/',
    image: '/img/beginners-guide-to-web-hosting-thumbnail.jpg',
    date: 'Dec 17, 2022',
    updated: '',
  },
  {
    title: 'Introducing Theme Redone – the modern WordPress Starter Theme',
    href: '/blog/wordpress-theme-starter-theme-redone/',
    image: '/img/introducing-theme-redone-wordpress-framework-by-webredone.jpg',
    date: 'Aug 21, 2022',
    updated: '',
  },
  {
    title: 'Embed React Components in WordPress Websites',
    href: '/blog/embed-react-components-in-wordpress-websites/',
    image: '/img/how-to-render-react-components-in-wordpress-1.jpg',
    date: 'Mar 29, 2022',
    updated: ' (Updated: Sep 2, 2022) ',
  },
];

export default function PortfolioPage() {
  return (
    <main className="main-content bg-white">
      <section
        className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-main-gradient pt-[74px] text-white md:min-h-[430px]"
        role="banner"
      >
        <AnimatedCanvasGrid />
        <div className="container relative z-[1]">
          <div className="max-w-[900px]">
            <ol className="mb-8 flex items-center gap-3 text-[15px] tracking-[0.7px] text-white/80 md:text-[17px]">
              <li>
                <Link className="text-white/85 hover:text-white" href="/">
                  Home
                </Link>
              </li>
              <li className="text-white/60">/</li>
              <li>
                <Link
                  className="text-white/85 hover:text-white"
                  href="/portfolio/"
                >
                  Portfolio
                </Link>
              </li>
            </ol>
            <h1 className="text-[54px] font-bold uppercase leading-none text-white sm:text-[68px] md:text-[90px] xl:text-[112px]">
              Portfolio
            </h1>
          </div>
        </div>
      </section>

      <section className="home-portfolio bg-silver py-[90px] md:py-[110px] xl:py-[130px]">
        <div className="container">
          <h2 className="sec-title sec-title--with-lead">Latest Projects</h2>
          <p className="lead text-center">
            <b>Design</b>: modern, clean, easy to reason about, fresh look &amp;
            feel.
            <br />
            <b>Code</b>: clean, semantic and organized
            <br />
            <b>Website/App: </b>optimized, responsive and functional.
          </p>

          <PortfolioGrid items={portfolioCards} />
        </div>
      </section>

      <section
        className="more-blog-posts bg-white py-[90px] md:py-[120px]"
        aria-label="Latest Blog Posts Section"
      >
        <div className="container text-center">
          <h2 className="sec-title text-center">
            <span>Latest Blog Posts</span>
          </h2>
          <div className="grid gap-[45px] text-left md:grid-cols-3 xl:gap-[60px]">
            {posts.map(post => (
              <article key={post.title} className="card card--blog">
                <Link
                  href={post.href}
                  className="relative mb-7 block aspect-[1.876/1] overflow-hidden bg-silver"
                  title={post.title}
                  aria-label={`Read more about ${post.title}`}
                >
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="(min-width: 720px) 33vw, 100vw"
                    className="object-cover transition duration-300 hover:scale-105"
                  />
                </Link>
                <div>
                  <h3 className="mb-5 text-[27px] font-black leading-[1.12] tracking-[1px] text-brand xl:text-[34px]">
                    <Link href={post.href} title={post.title}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mb-0 text-[15px] tracking-[0.6px] text-[#777] lg:text-[16px]">
                    <span>
                      <time>{post.date}</time>
                      {post.updated && (
                        <span className="last-updated-on">{post.updated}</span>
                      )}
                      &nbsp;
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
          <Link
            href="/blog/"
            className="mx-auto mt-[60px] inline-flex min-w-[220px] items-center justify-center rounded-[15px] bg-main-gradient px-[35px] py-[18px] text-[18px] font-bold text-white shadow-[0_10px_25px_rgba(29,129,204,0.3)] transition hover:opacity-90"
          >
            <span>Go to Blog</span>
          </Link>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}
