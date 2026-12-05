import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/app/components/Sections/PageHero';
import { LatestBlogPosts } from '@/app/components/Sections/LatestBlogPosts';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '@/app/lib/seo';

const seo: PageSeo = {
  path: '/services/',
  title: 'Services - Web Redone',
  description:
    'Web Redone Full Stack Web Design & Development agency - Services page',
  ogTitle: 'Services',
  ogType: 'article',
  datePublished: '2018-11-19T15:11:12+00:00',
  dateModified: '2019-02-14T19:12:16+00:00',
  breadcrumbs: [
    { name: 'Home', item: 'https://webredone.com/' },
    { name: 'Services' },
  ],
};

export const metadata: Metadata = buildPageMetadata(seo);

const services = [
  {
    title: 'Custom WordPress Development',
    text: "We strongly focus on developing performant, scalable, and optimized WordPress solutions tailored specifically for the client's needs. Built on top of our in-house Gutenberg-ready framework.",
    href: '/services/custom-wordpress-development/',
    image: '/img/webredone-services-custom-wordpress-development.jpg',
    alt: 'Webredone.com - services - custom wordpress development',
    reverse: false,
  },
  {
    title: 'Custom Javascript Development',
    text: 'Everything Javascript. Existing website enhancement, 3rd party API integrations, or complete Full-Stack or SPA apps built with React or Vue.',
    href: '/services/javascript-development/',
    image: '/img/webredone-services-custom-javascript-development.jpg',
    alt: 'Webredone.com - services - custom javascript development',
    reverse: true,
  },
  {
    title: 'Web animation',
    text: 'Every website "comes to life" with a little bit (or a little bit more) animation. We do SVG, HTML, and Canvas animation to help you enhance your brand and tell a story.',
    href: '/services/web-animation/',
    image: '/img/webredone-services-custom-web-svg-animation.jpg',
    alt: 'Webredone.com - services - custom web SVG animation',
    reverse: false,
  },
  {
    title: 'Front-End Development',
    text: 'Need help with design to HTML conversion? Keep your team focused on the business logic and let us help with the front-end stuff.',
    href: '/services/front-end-development/',
    image: '/img/webredone-services-custom-front-end-development.jpg',
    alt: 'Webredone.com - services - custom front-end development',
    reverse: true,
  },
];

const techStack = [
  {
    name: 'html5',
    icon: '/img/tech-icons/html5.svg',
    description:
      'HTML5 is markup language for the structure and presentation of World Wide Web contents.',
  },
  {
    name: 'PHP',
    icon: '/img/tech-icons/php.svg',
    description:
      'PHP is an open-source, server-side, scripting language used for the development of web applications.',
  },
  {
    name: 'css3',
    icon: '/img/tech-icons/css3.svg',
    description:
      'CSS stands for Cascading Style Sheets. CSS describes how HTML elements are to be displayed on screen, paper, or in other media.',
  },
  {
    name: 'javascript (ES6)',
    icon: '/img/tech-icons/javascript.svg',
    description:
      'JavaScript is a programming language commonly used in web development.',
  },
  {
    name: 'Wordpress',
    icon: '/img/tech-icons/wordpress.svg',
    description:
      'WordPress is an open-source content management system used to build and maintain websites.',
  },
  {
    name: 'NodeJS',
    icon: '/img/tech-icons/nodejs.svg',
    description:
      'Node.js (Node) is an open-source development platform for executing JavaScript code server-side.',
  },
  {
    name: 'ExpressJS',
    icon: '/img/tech-icons/express.svg',
    description:
      'Express, is an open-source web application framework for Node.js, designed for building web applications and APIs.',
  },
  {
    name: 'Vue.js',
    icon: '/img/tech-icons/vue.svg',
    description:
      'Vue.js (commonly referred to as Vue; pronounced /vju:/, like view) is an open-source JavaScript framework for building user interfaces and single-page applications.',
  },
  {
    name: 'React',
    icon: '/img/tech-icons/react.svg',
    description:
      'React (also known as React.js or ReactJS) is a JavaScript library for building user interfaces. It is maintained by Facebook.',
  },
  {
    name: 'MongoDB',
    icon: '/img/tech-icons/mongodb.svg',
    description:
      'MongoDB is an open source NoSQL database management system (DBMS) that uses a document-oriented database model which supports various forms of data.',
  },
  {
    name: 'MySQL',
    icon: '/img/tech-icons/mysql.svg',
    description:
      'MySQL is an Oracle-backed open source relational database management system (RDBMS) based on Structured Query Language (SQL).',
  },
  {
    name: 'Firebase',
    icon: '/img/tech-icons/firebase.svg',
    description:
      'Firebase is a Backend-as-a-Service — BaaS — that started as a YC11 startup and grew up into a next-generation app-development platform on Google Cloud Platform.',
  },
  {
    name: 'SASS',
    icon: '/img/tech-icons/sass.svg',
    description:
      'Sass is a preprocessor scripting language that is interpreted or compiled into Cascading Style Sheets (CSS).',
  },
];

export default function ServicesPage() {
  return (
    <main className="main-content bg-white">
      <SchemaGraph {...seo} />
      <PageHero
        title="Services"
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services/' },
        ]}
      />

      {/* Intro */}
      <section className="bg-white">
        <div className="container py-[90px] md:py-[110px] xl:py-[130px]">
          <h2 className="sec-title sec-title--with-lead text-center" data-reveal>
            Full-Stack
            <br /> web development team
          </h2>
          <p className="lead text-center" data-reveal>
            Rather than being a full-service agency, we focus on what we know
            the best.
            <br />
            We write high-level optimized code and transform your designs and
            ideas into performant websites and apps.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="services-grid bg-white pb-[90px] md:pb-[120px]">
        <div className="container space-y-[40px] md:space-y-[50px]">
          {services.map((service, index) => (
            <article
              key={service.title}
              data-reveal
              className={`group grid items-center overflow-hidden rounded-[24px] border border-black/[0.06] bg-white shadow-card transition-all duration-300 ease-spring hover:-translate-y-1 hover:shadow-lift md:grid-cols-2 ${
                service.reverse ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              {/* Single site-wide service-image ratio: 3:2 (1536x1024). */}
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-silver">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 720px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-spring group-hover:scale-[1.04]"
                />
                <span className="absolute left-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white/90 font-mono text-[15px] font-bold text-secondary backdrop-blur">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="p-[34px] sm:p-[48px] md:p-[56px] xl:p-[72px]">
                <h3 className="mb-6 text-[30px] font-bold leading-[1.05] text-brand md:text-[38px] xl:text-[46px]">
                  {service.title}
                </h3>
                <p className="mb-8 max-w-[560px] text-[17px] leading-[1.6] text-[color:var(--muted)] md:text-[19px]">
                  {service.text}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-2 text-[15px] font-bold uppercase tracking-[0.08em] text-secondary transition hover:gap-3 hover:text-brand"
                >
                  Read More
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="tech-stack bg-mist py-[90px] md:py-[110px] xl:py-[130px]">
        <div className="container">
          <h2 className="sec-title sec-title--with-lead" data-reveal>
            Tech Stack
          </h2>
          <p className="lead text-center" data-reveal>
            Languages, tools, frameworks and other tech we are experts at and
            use on a daily basis at WebRedone
          </p>

          <div
            className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
            data-reveal
          >
            {techStack.map(tech => (
              <div
                key={tech.name}
                tabIndex={0}
                className="group relative min-h-[64px] rounded-[14px] border border-black/[0.05] bg-white p-[14px] shadow-soft outline-none transition-all duration-300 ease-spring hover:z-20 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-lift focus-visible:z-20 focus-visible:-translate-y-1 focus-visible:shadow-lift"
              >
                <div className="flex items-center gap-[12px]">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-brand p-[8px] transition-transform duration-300 ease-spring group-hover:scale-105">
                    <Image
                      src={tech.icon}
                      alt=""
                      width={26}
                      height={26}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="text-[18px] font-semibold leading-none text-brand md:text-[19px]">
                    {tech.name}
                  </div>
                </div>
                <div className="pointer-events-none absolute left-1/2 top-[-14px] z-30 w-[260px] -translate-x-1/2 -translate-y-full rounded-[12px] bg-brand px-[16px] py-[13px] opacity-0 shadow-lift transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="m-0 text-[13px] leading-[1.35] text-white/90 lg:text-[13px]">
                    {tech.description}
                  </p>
                  <span className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-[7px] border-x-transparent border-t-brand" />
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
