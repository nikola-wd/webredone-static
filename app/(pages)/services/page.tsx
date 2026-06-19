import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedCanvasGrid } from '@/app/components/AnimatedCanvasGrid';
import { ContactCTA } from '@/app/components/Sections/ContactCTA';

export const metadata: Metadata = {
  title: 'Services - Web Redone',
  description:
    'Web Redone Full Stack Web Design & Development agency - Services page',
};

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

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 792.033 792.033"
      aria-hidden="true"
      className="ml-3 fill-current"
    >
      <path d="M617.858,370.896L221.513,9.705c-13.006-12.94-34.099-12.94-47.105,0c-13.006,12.939-13.006,33.934,0,46.874 l372.447,339.438L174.441,735.454c-13.006,12.94-13.006,33.935,0,46.874s34.099,12.939,47.104,0l396.346-361.191 c6.932-6.898,9.904-16.043,9.441-25.087C627.763,386.972,624.792,377.828,617.858,370.896z" />
    </svg>
  );
}

export default function ServicesPage() {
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
                  href="/services/"
                >
                  Services
                </Link>
              </li>
            </ol>
            <h1 className="text-[54px] font-bold uppercase leading-none text-white sm:text-[68px] md:text-[90px] xl:text-[112px]">
              Services
            </h1>
          </div>
        </div>
      </section>

      <section className="flow">
        <div className="container py-[90px] md:py-[110px] xl:py-[130px]">
          <h2 className="sec-title sec-title--with-lead text-center">
            Full-Stack
            <br /> web development team
          </h2>
          <p className="lead text-center">
            Rather than being a full-service agency, we focus on what we know
            the best.
            <br />
            We write high-level optimized code and transform your designs and
            ideas into performant websites and apps.
          </p>
        </div>
      </section>

      <section className="services-grid pb-[90px] md:pb-[120px]">
        <div className="container space-y-[70px] md:space-y-[95px]">
          {services.map(service => (
            <article
              key={service.title}
              className={`grid items-center gap-0 overflow-hidden bg-white shadow-[0_15px_35px_rgba(22,40,56,0.12)] md:grid-cols-2 ${
                service.reverse ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div className="relative aspect-square min-h-[300px] w-full overflow-hidden bg-silver">
                <Image
                  src={service.image}
                  alt={service.alt}
                  width={720}
                  height={720}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-[35px] sm:p-[45px] md:p-[60px] xl:p-[80px]">
                <h3 className="mb-7 text-[32px] font-black leading-[1.05] tracking-[1.6px] text-brand md:text-[42px] xl:text-[52px]">
                  {service.title}
                </h3>
                <p className="mb-8 max-w-[620px] text-[18px] leading-[1.55] tracking-[0.8px] text-[#666] md:text-[20px]">
                  {service.text}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex items-center text-[18px] font-bold uppercase tracking-[1px] text-secondary transition hover:text-brand"
                >
                  Read More
                  <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="tech-stack bg-silver py-[90px] md:py-[110px] xl:py-[130px]">
        <div className="container">
          <h2 className="sec-title sec-title--with-lead">Tech Stack</h2>
          <p className="lead text-center">
            Languages, tools, frameworks and other tech we are experts at and
            use on a daily basis at WebRedone
          </p>

          <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:gap-x-[20px] xl:gap-y-[15px]">
            {techStack.map(tech => (
              <div
                key={tech.name}
                tabIndex={0}
                className="group relative min-h-[60px] rounded-[6px] bg-white p-[10px] shadow-[0_6px_18px_rgba(22,40,56,0.06)] outline-none transition hover:-translate-y-1 hover:z-20 hover:shadow-[0_18px_35px_rgba(22,40,56,0.14)] focus-visible:-translate-y-1 focus-visible:z-20 focus-visible:shadow-[0_18px_35px_rgba(22,40,56,0.14)]"
              >
                <div className="flex items-center gap-[12px] transition duration-200">
                  <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[5px] bg-brand p-[7px]">
                    <Image
                      src={tech.icon}
                      alt=""
                      width={26}
                      height={26}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="text-[20px] font-normal leading-none tracking-[0] text-black md:text-[21px]">
                    {tech.name}
                  </div>
                </div>
                <div className="pointer-events-none absolute left-1/2 top-[-14px] z-30 w-[270px] -translate-x-1/2 -translate-y-full rounded-[5px] bg-brand px-[15px] py-[12px] opacity-0 shadow-[0_15px_35px_rgba(22,40,56,0.25)] transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <p className="m-0 text-[13px] leading-[1.3] tracking-[0] text-white lg:text-[13px]">
                    {tech.description}
                  </p>
                  <span className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-[7px] border-x-transparent border-t-brand" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="more-blog-posts py-[90px] md:py-[120px]"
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
                        <span className="last-updated-on">
                          {post.updated}
                        </span>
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
