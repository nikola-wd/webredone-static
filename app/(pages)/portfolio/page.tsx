import type { Metadata } from 'next';
import { PageHero } from '@/app/components/Sections/PageHero';
import { PortfolioGrid } from '@/app/components/Portfolio/PortfolioGrid';
import { LatestBlogPosts } from '@/app/components/Sections/LatestBlogPosts';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import { portfolioCards } from '@/app/data/portfolio/caseStudies';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '@/app/lib/seo';

// Live archive: CollectionPage schema with a primary image but NO og:image
// meta, no meta description, og:type=website (mirrors Yoast output).
const seo: PageSeo = {
  path: '/portfolio/',
  title: 'Portfolios Archive - Web Redone',
  ogTitle: 'Portfolios Archive',
  ogType: 'website',
  pageType: 'CollectionPage',
  breadcrumbs: [
    { name: 'Home', item: 'https://webredone.com/' },
    { name: 'Portfolios' },
  ],
  image: {
    url: 'https://webredone.com/wp-content/uploads/2019/09/webredone-wordpress-website-beachfrontpropertymanagement-hero-1.webp',
    width: 1920,
    height: 800,
    type: 'image/webp',
    caption:
      'custom wordpress theme beachfront property management - webredone.com',
  },
  ogImage: false,
};

export const metadata: Metadata = buildPageMetadata(seo);

export default function PortfolioPage() {
  return (
    <main className="main-content bg-white">
      <SchemaGraph {...seo} />
      <PageHero
        title="Portfolio"
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Portfolio', href: '/portfolio/' },
        ]}
      />

      <section className="home-portfolio bg-mist py-[90px] md:py-[110px] xl:py-[130px]">
        <div className="container">
          <h2 className="sec-title sec-title--with-lead" data-reveal>
            Latest Projects
          </h2>
          <p className="lead text-center" data-reveal>
            <b className="font-semibold text-brand">Design</b>: modern, clean,
            easy to reason about, fresh look &amp; feel.
            <br />
            <b className="font-semibold text-brand">Code</b>: clean, semantic
            and organized
            <br />
            <b className="font-semibold text-brand">Website/App: </b>optimized,
            responsive and functional.
          </p>

          <PortfolioGrid items={portfolioCards} />
        </div>
      </section>

      <LatestBlogPosts />

      <ContactCTA />
    </main>
  );
}
