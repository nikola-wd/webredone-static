import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import { PortfolioGrid } from '@/app/components/Portfolio/PortfolioGrid';
import {
  getPortfolioCaseStudy,
  getRelatedPortfolioCards,
  portfolioCaseStudies,
} from '@/app/data/portfolio/caseStudies';
import styles from '@/app/components/PortfolioSingle/PortfolioSingle.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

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

export function generateStaticParams() {
  return portfolioCaseStudies.map(item => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getPortfolioCaseStudy(slug);

  if (!caseStudy) {
    return {
      title: 'Not Found',
      description: 'The page you are looking for does not exist.',
    };
  }

  return {
    title: caseStudy.title,
    description: caseStudy.description,
  };
}

export default async function PortfolioCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const caseStudy = getPortfolioCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  const relatedCards = getRelatedPortfolioCards(caseStudy.relatedSlugs);

  return (
    <main className="main-content bg-white">
      <section
        className={styles.caseStudyHero}
        style={{ backgroundImage: `url('${caseStudy.heroImage}')` }}
        role="banner"
      >
        <div className={styles.breadcrumbsTitleWrap}>
          <ol className={styles.breadcrumbs}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/portfolio/">Portfolio</Link>
            </li>
            <li>/</li>
            <li>
              <Link href={`/portfolio/${caseStudy.slug}/`}>
                {caseStudy.heading}
              </Link>
            </li>
          </ol>
          <h1>{caseStudy.heading}</h1>
        </div>
      </section>

      {caseStudy.sections.map(section => (
        <section
          key={section.title}
          className={[
            styles.caseStudyBlock,
            section.silver ? styles.silver : '',
            section.reverse ? styles.reverse : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <div className={styles.col}>
            <div className={styles.txt}>
              <h2>{section.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: section.html }} />
            </div>
          </div>
          <div className={`${styles.col} ${styles.imageCol}`}>
            {section.images.map(image => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={857}
                height={620}
                sizes="(max-width: 991px) 100vw, 50vw"
                unoptimized={image.src.endsWith('.gif')}
              />
            ))}
          </div>
        </section>
      ))}

      <section className={styles.moreImages}>
        <div className={styles.moreImagesContainer}>
          {caseStudy.moreImages.map(image => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={1000}
              height={1200}
              sizes="(max-width: 1040px) 100vw, 1000px"
              unoptimized={image.src.endsWith('.gif')}
            />
          ))}
        </div>
      </section>

      <section className={styles.moreCaseStudies}>
        <div className="container">
          <h2 className="sec-title text-center">
            <span>More Projects</span>
          </h2>
          <PortfolioGrid items={relatedCards} />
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
