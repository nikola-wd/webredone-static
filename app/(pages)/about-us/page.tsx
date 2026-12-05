import type { Metadata } from 'next';
import { PageHero } from '@/app/components/Sections/PageHero';
import { LatestBlogPosts } from '@/app/components/Sections/LatestBlogPosts';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '@/app/lib/seo';
import styles from '@/app/components/About/AboutTeam.module.css';

const seo: PageSeo = {
  path: '/about-us/',
  title: 'About Us - Web Redone',
  description:
    'Web Redone Full Stack Web Design & Development agency - About Us page',
  ogTitle: 'About Us',
  ogType: 'article',
  datePublished: '2018-11-19T15:11:31+00:00',
  dateModified: '2019-02-14T19:11:42+00:00',
  breadcrumbs: [
    { name: 'Home', item: 'https://webredone.com/' },
    { name: 'About Us' },
  ],
};

export const metadata: Metadata = buildPageMetadata(seo);

const team = [
  {
    name: 'Nikola Ivanov',
    role: 'Founder & Full Stack developer',
    image: '/img/team-tinypng/nikola-i.png',
  },
  {
    name: 'Stefan Andonovic',
    role: 'Co-Founder & Full Stack developer',
    image: '/img/team-tinypng/stefan-a.png',
  },
  {
    name: 'Djordje Andonovic',
    role: 'Front-end developer',
    image: '/img/team-tinypng/djordje-a.png',
  },
];

export default function AboutUsPage() {
  return (
    <main className="main-content bg-white">
      <SchemaGraph {...seo} />
      <PageHero
        title="About Us"
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'About Us', href: '/about-us/' },
        ]}
      />

      <section className="sec--who-we-are bg-white py-[90px] md:py-[110px] xl:py-[130px]">
        <div className="container">
          <h2 className="sec-title sec-title--with-lead" data-reveal>
            Who we are
          </h2>
          <p className="lead mb-0 text-center" data-reveal>
            By the name &quot;WebREDONE&quot; we want to point out that we give
            everything we know into each project, be it a small few pages
            website, or a large app. We pursue modern and clean design and
            top-notch quality of code.
          </p>
        </div>
      </section>

      <section
        className={`${styles.aboutTeam} about-team bg-mist py-[90px] md:py-[110px] xl:py-[130px]`}
      >
        <div className="container">
          <h2 className="sec-title sec-title--with-lead" data-reveal>
            Team WebREDONE
          </h2>
          <p className="lead text-center" data-reveal>
            We are a strong team of three that you can rely on. We twist and
            turn WordPress upside down so you don&apos;t have to.
          </p>

          <div className="flex flex-wrap justify-between gap-0">
            {team.map((member, i) => (
              <div
                key={member.name}
                data-reveal
                style={
                  {
                    width: 'calc((100% - 60px) / 3)',
                    '--reveal-delay': `${i * 120}ms`,
                  } as React.CSSProperties
                }
                className={`${styles.col} col`}
              >
                <div className={styles.teamMemberCard}>
                  <div className={styles.teamMemberCardBg}>
                    <div
                      className={styles.teamMemberCardImg}
                      style={{ backgroundImage: `url('${member.image}')` }}
                    />
                  </div>
                  <h5>{member.name}</h5>
                  <h6>{member.role}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LatestBlogPosts />

      <ContactCTA />
    </main>
  );
}
