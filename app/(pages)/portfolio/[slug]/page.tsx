import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PageHero } from '@/app/components/Sections/PageHero';
import { LatestBlogPosts } from '@/app/components/Sections/LatestBlogPosts';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import { PortfolioGrid } from '@/app/components/Portfolio/PortfolioGrid';
import {
  getPortfolioCaseStudy,
  getRelatedPortfolioCards,
  portfolioCaseStudies,
  type PortfolioCaseStudy,
} from '@/app/data/portfolio/caseStudies';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '@/app/lib/seo';
import styles from '@/app/components/PortfolioSingle/PortfolioSingle.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

// Mirrors live Yoast output; note the breadcrumb says "Portfolios" (plural),
// matching the WP archive name, while the visible UI crumb says "Portfolio".
function caseStudySeo(caseStudy: PortfolioCaseStudy): PageSeo {
  return {
    path: `/portfolio/${caseStudy.slug}/`,
    title: caseStudy.title,
    description: caseStudy.description,
    ogTitle: caseStudy.heading,
    ogType: 'article',
    datePublished: caseStudy.seo.datePublished,
    dateModified: caseStudy.seo.dateModified,
    breadcrumbs: [
      { name: 'Home', item: 'https://webredone.com/' },
      { name: 'Portfolios', item: 'https://webredone.com/portfolio/' },
      { name: caseStudy.heading },
    ],
    image: caseStudy.seo.image,
    ogImage: true,
  };
}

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

  return buildPageMetadata(caseStudySeo(caseStudy));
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
      <SchemaGraph {...caseStudySeo(caseStudy)} />
      <PageHero
        title={caseStudy.heading}
        bgImage={caseStudy.heroImage}
        center
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Portfolio', href: '/portfolio/' },
          { name: caseStudy.heading, href: `/portfolio/${caseStudy.slug}/` },
        ]}
      />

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
          <div className={styles.col} data-reveal={section.reverse ? 'right' : 'left'}>
            <div className={styles.txt}>
              <h2>{section.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: section.html }} />
            </div>
          </div>
          <div
            className={`${styles.col} ${styles.imageCol}`}
            data-reveal={section.reverse ? 'left' : 'right'}
          >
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
            <div key={image.src} data-reveal>
              <Image
                src={image.src}
                alt={image.alt}
                width={1000}
                height={1200}
                sizes="(max-width: 1040px) 100vw, 1000px"
                unoptimized={image.src.endsWith('.gif')}
              />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.moreCaseStudies}>
        <div className="container">
          <h2 className="sec-title text-center" data-reveal>
            <span>More Projects</span>
          </h2>
          <PortfolioGrid items={relatedCards} />
        </div>
      </section>

      <LatestBlogPosts />

      <ContactCTA />
    </main>
  );
}
