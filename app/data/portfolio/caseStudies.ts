import type { PortfolioCard } from '@/app/components/Portfolio/PortfolioGrid';

export interface PortfolioCaseStudyImage {
  src: string;
  alt: string;
}

export interface PortfolioCaseStudySection {
  title: string;
  html: string;
  images: PortfolioCaseStudyImage[];
  reverse: boolean;
  silver: boolean;
}

export interface PortfolioCaseStudySeo {
  /** Yoast dates from the live page */
  datePublished: string;
  dateModified: string;
  /** live primary image (og:image + schema ImageObject), verbatim */
  image: {
    url: string;
    width: number;
    height: number;
    type: string;
    caption?: string;
  };
}

export interface PortfolioCaseStudy {
  slug: string;
  title: string;
  description: string;
  heading: string;
  heroImage: string;
  seo: PortfolioCaseStudySeo;
  sections: PortfolioCaseStudySection[];
  moreImages: PortfolioCaseStudyImage[];
  relatedSlugs: string[];
}

export const portfolioCards: Array<PortfolioCard & { slug: string }> = [
  {
    slug: 'hiragame',
    title: 'Hiragame',
    text: 'Hiragame is a free hiragana practice app: learners choose any set of characters and drill them without limits, with audio and no sign-up.',
    href: '/portfolio/hiragame/',
    image: '/img/portfolio/hiragame-thumb.jpg',
  },
  {
    slug: 'beach-front',
    title: 'Beach Front',
    text: 'Beach Front Property Management provides quality third-party, property management services for thousands of units in apartment communities and commercial buildings in Southern California.',
    href: '/portfolio/beach-front/',
    image:
      '/img/portfolio/webredone-wordpress-website-beachfrontpropertymanagement-thumbnail-1.jpg',
  },
  {
    slug: 'nulife',
    title: 'NuLife',
    text: 'NuLife was founded with the mission to become the most effective drug and alcohol addiction treatment program in the country.',
    href: '/portfolio/nulife/',
    image:
      '/img/portfolio/webredone_web-design-and-development-agency_nuliferecovery-thumb.jpg',
  },
  {
    slug: 'refugepoint',
    title: 'REFUGEPOINT',
    text: 'RefugePoint assists urban refugees and facilitates their self-reliance.',
    href: '/portfolio/refugepoint/',
    image: '/img/portfolio/rpthumb-1.jpg',
  },
  {
    slug: 'zakuvavanje',
    title: 'Zakuvavanje',
    text: 'Zakuvavanje is a fine-dining food blog run by two professional chefs and a web developer with a great passion for cooking.',
    href: '/portfolio/zakuvavanje/',
    image: '/img/portfolio/zakuvavanject-1.jpg',
  },
  {
    slug: 'peemz-ecommerce',
    title: 'Peemz Ecommerce',
    text: 'The start-up that empowered independent boutiques to communicate and sell easily via a mobile app and a website.',
    href: '/portfolio/peemz-ecommerce/',
    image: '/img/portfolio/peemzshop-1.jpg',
  },
  {
    slug: 'peemz',
    title: 'Peemz',
    text: 'Peemz is a French company that allows boutiques and designers to connect to the world through the mobile experience.',
    href: '/portfolio/peemz/',
    image: '/img/portfolio/peemzct-1.jpg',
  },
  {
    slug: 'dreamhost',
    title: 'Dreamhost',
    text: 'DreamHost proudly hosts over 1.5 million websites, WordPress blogs, and applications for designers, developers, small businesses, and more.',
    href: '/portfolio/dreamhost/',
    image: '/img/portfolio/dhct.jpg',
  },
  {
    slug: 'bixlabs',
    title: 'Bixlabs',
    text: 'Bixlabs is an app development company from Montevideo, Uruguay',
    href: '/portfolio/bixlabs/',
    image: '/img/portfolio/bixct-1.jpg',
  },
  {
    slug: 'silipint',
    title: 'SiliPint',
    text: 'Silipint produces simple, durable and versatile silicone cups.',
    href: '/portfolio/silipint/',
    image: '/img/portfolio/spt-1.jpg',
  },
];

export const portfolioCaseStudies: PortfolioCaseStudy[] = [
  {
    slug: 'hiragame',
    title: 'Hiragame case study - Hiragana practice app in Svelte - Web Redone',
    description:
      'Case study for Hiragame, our free hiragana practice app: Svelte and TypeScript, generated audio, static content pages in English and French, hosted on Cloudflare.',
    heading: 'Hiragame',
    heroImage: '/img/portfolio/hiragame/hiragame-hero.webp',
    seo: {
      datePublished: '2026-12-06T23:00:00+00:00',
      dateModified: '2026-12-06T23:00:00+00:00',
      image: {
        url: 'https://webredone.com/img/portfolio/hiragame/hiragame-hero.webp',
        width: 1920,
        height: 800,
        type: 'image/webp',
        caption: 'Hiragame hiragana practice app - webredone.com',
      },
    },
    sections: [
      {
        title: 'ABOUT HIRAGAME',
        html: '<p>Hiragame is a free hiragana practice app, and one of our own products. Learners pick the characters they\'re studying, from a single row to all 107, and practice them for as long as they like: no lessons to unlock, no daily limit and no account. <a href="https://hiragame.com/" target="_blank" rel="noopener">Practice hiragana for free</a></p> <p>The app is built for beginners learning to read Japanese. It covers the complete hiragana set (46 basic characters, 25 voiced characters and 36 combinations), plus 400 beginner words spelled only with the characters the learner has selected.</p> <p>Hiragame complements Japanese courses rather than replacing them. It focuses on one skill, reading the kana fluently, and gives learners unlimited practice alongside any course or app they use.</p>',
        images: [
          {
            src: '/img/portfolio/hiragame/hiragame-1.jpg',
            alt: 'Webredone web design & development - Hiragame hiragana practice app home screen',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: "<p>The brief was simple: practice that never runs out. Any mix of characters, as many questions as you want, on a phone, with nothing to sign up for.</p> <p>Recognising a character once isn't the same as reading it, so the app had to practice it from several sides: matching hiragana and romaji both ways, hearing a sound and picking the character, and typing the reading. The characters people miss should come back until they stick, and look-alikes like ぬ and め should be practiced on purpose.</p> <p>Single characters aren't enough either. Learners needed real words they can already read, spelled only with the characters they've picked so far.</p> <p>And an app alone doesn't get found. Hiragame needed content pages that answer the questions beginners search for, with sources, in more than one language, and that lead straight into practice.</p>",
        images: [
          {
            src: '/img/portfolio/hiragame/hiragame-2.jpg',
            alt: 'Webredone web design & development - Hiragame practice modes: Mixed, Listen and Type',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: "<p>The app is built with Svelte 5 and TypeScript on Vite. There's no account and no server database: the learner's selection, settings and mistakes are saved in the browser on their own device. Hiragame can be added to the home screen and opened like an app.</p> <p>Practice adapts to the learner. Anything the learner gets wrong is queued to reappear shortly after, and only leaves the Mistakes list after three unaided correct answers in a row. Correct answers are scheduled for spaced review at growing intervals, from one day up to 30 days. In Mixed mode with single characters, the wrong choices favour characters the learner has confused before, then look-alikes. Typing accepts the common romaji spellings (shi or si, tsu or tu), and n or nn for ん.</p> <p>The audio for all 107 characters and the 400 beginner words was generated locally with the VOICEVOX Nemo voice and ships with the app as plain files. Listening needs no speech service, account or API call. The words come from the JMdict dictionary and the example sentences from native speakers on Tatoeba, each credited on the site with its licence.</p> <p>The content pages (a hiragana chart with audio, beginner words and sentences, a usage guide and articles) are static HTML generated at build time from the same design tokens as the app. They're readable without JavaScript, available in English and French, and their buttons open the app with the right rows already selected.</p> <p>Hiragame runs on Cloudflare Workers. Every change goes through GitHub Actions: type checks, unit tests and Playwright browser tests, then deployment and a check of the live site, with a rollback workflow ready. On PageSpeed Insights the homepage scores 100 for Performance, Accessibility, Best Practices and SEO on mobile, with the main content painted in 0.9 s.</p> <p><strong>Tech:</strong> Svelte 5, TypeScript, Vite, Cloudflare Workers, Paraglide JS, Playwright, VOICEVOX Nemo</p>",
        images: [
          {
            src: '/img/portfolio/hiragame/hiragame-3.jpg',
            alt: 'Webredone web design & development - Hiragame beginner words with pictures and audio',
          },
          {
            src: '/img/portfolio/hiragame/hiragame-4.jpg',
            alt: 'Webredone web design & development - Hiragame PageSpeed Insights scores',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/hiragame/hiragame-more.jpg',
        alt: 'Web Redone case study full image - 0',
      },
    ],
    relatedSlugs: ['zakuvavanje', 'dreamhost'],
  },
  {
    slug: 'beach-front',
    title: 'Beach Front - Web Redone',
    description:
      'Full Stack Web Development Agency specialized in crafting custom WordPress websites and React / Next.js applications.',
    heading: 'Beach Front',
    heroImage:
      '/img/portfolio/beach-front/webredone-wordpress-website-beachfrontpropertymanagement-hero-1.webp',
    seo: {
      datePublished: '2019-09-19T21:31:54+00:00',
      dateModified: '2022-08-10T21:14:36+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2019/09/webredone-wordpress-website-beachfrontpropertymanagement-hero-1.webp',
        width: 1920,
        height: 800,
        type: 'image/webp',
        caption:
          'custom wordpress theme beachfront property management - webredone.com',
      },
    },
    sections: [
      {
        title: 'ABOUT BEACH FRONT',
        html: '<p><a href="https://bfpminc.com/" rel="noopener nofollow" target="_blank">Beach Front Property Management</a> provides quality third-party, property management services for thousands of units in apartment communities and commercial buildings in Southern California.</p> <p>&#8220;Choosing a property management company for your rental or investment property is a huge decision – one that could make or break your future as a property owner. Will you have the time and resources to grow or will you be stuck in the minutia?&#8221;</p>',
        images: [
          {
            src: '/img/portfolio/beach-front/beachfront_webredone_design_and_development_studio_1.jpg',
            alt: 'Webredone web design & development - Beach Front website image 1',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>Beach Front Property Management approached us with the intent of completely redesigning their website.</p> <p>They already had a beautiful and clean design done by their internal team.</p> <p>The idea was to develop a custom WordPress theme that is fast, easily manageable, and with as few plugins as possible installed.</p>',
        images: [
          {
            src: '/img/portfolio/beach-front/beachfront_webredone_design_and_development_studio_2.jpg',
            alt: 'Webredone web design & development - Beach Front website image 2',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>We approached developing Beach Front&#8217;s new website as we do for any WordPress-based project. From scratch, based on our tested and proven theme starter.</p> <p>At that time, <a href="/blog/wordpress-gutenberg-editor-what-it-is-and-why-its-great/">Gutenberg</a> hadn&#8217;t yet been developed; In order to get as much possibility regarding different layouts and the ease of reusing and rearranging sections, we went with the ACF&#8217;s Flexible Content field.</p>',
        images: [
          {
            src: '/img/portfolio/beach-front/beachfront_webredone_design_and_development_studio_3.jpg',
            alt: 'Webredone web design & development - Beach Front website image 3',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/beach-front/beachfront_webredone_design_and_development_studio_4.jpg',
        alt: 'Web Redone case study full image - 0',
      },
      {
        src: '/img/portfolio/beach-front/screencapture-bfpminc-blog-2022-04-11-12_02_11-scaled-2.webp',
        alt: 'Web Redone case study full image - 1',
      },
    ],
    relatedSlugs: ['refugepoint', 'peemz-ecommerce'],
  },
  {
    slug: 'nulife',
    title:
      'NuLife case study - Landing page redesign, SVG animation - Web Redone',
    description:
      'Landing page redesign and coding for Nulife. Subtle SVG graphics animation, SEO, load-time and accessibility optimization. Booking service integration.',
    heading: 'NuLife',
    heroImage:
      '/img/portfolio/nulife/webredone_web-design-and-development-agency_nuliferecovery-hero-image.jpg',
    seo: {
      datePublished: '2019-05-09T09:20:59+00:00',
      dateModified: '2019-09-26T22:37:25+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2019/05/webredone_web-design-and-development-agency_nuliferecovery-hero-image.jpg',
        width: 1920,
        height: 860,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT NULIFE',
        html: '<p>NuLife Recovery is a luxury co-ed inpatient and outpatient residential treatment center based in the beautiful hills of Calabasas, California adjacent to Malibu; the tranquil 14 acres provide patients a chance to find peace.</p> <p>&#8220;The truth is, addiction is not a moral failing. A lack of willpower or weakness does not cause it. It is an illness – that affects the mind, takes over the body, and sickens the spirit – and it is treatable. However, not all treatment is the same. Contrary to popular belief, getting sober for the sake of being sober, isn’t enough. Long-term recovery requires much more than abstinence.&#8221;</p>',
        images: [
          {
            src: '/img/portfolio/nulife/webredone_web-design-and-development-agency_nuliferecovery-redesign-image-1.jpg',
            alt: 'webredone web design and development agency nuliferecovery redesign image 1',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>Nulife approached us with a desire to redesign their landing page, and give it a more professional and up to date look. </p> <p>That was only one aspect of the project, as they also needed an implementation of a new booking form that would automate their process and gather information in one place about Initial assessment date, contact information and Insurance &#038; Payment information of a prospect.</p> <p>They had some rough guidelines about how the new page layout would look like, what kind of logic and animations they wanted.</p> <p>This was a beginning project as we are currently in the process of completely redesigning and transferring their static website to WordPress for easier management and better SEO and Load Time Optimization.</p>',
        images: [
          {
            src: '/img/portfolio/nulife/webredone_web-design-and-development-agency_nuliferecovery-redesign-image-2.gif',
            alt: 'webredone web design and development agency nuliferecovery redesign image 2',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>Since this was a single landing page on their website consisting of more than 30 other pages, we decided that we should keep the existing header and footer (for now, in the whole website redesign project that will be redesigned as well to fit better).</p> <p>Nulife had an idea to use a video as a background of the hero area which we optimized and implemented.</p> <p>After thinking and researching about what booking system we should use to make their process more intuitive and faster, we tried a few options and in the end we opted for a paid service called youcanbook.me, which perfectly fulfilled all the needs for the form and their admin user interface is pretty straightforward in terms of setting the fields, available dates, and managing prospects and follow-up emails.</p> <p>The overall design is based on their current color scheme with a few variations and a bit more white space for the better placement of sections and improved readability.</p> <p>We also designed SVG illustrations to accompany related text content, and subtly animated them to make them feel a bit more &#8220;alive&#8221;.</p> <p><strong>Tech:</strong> Javascript(es6), HTML, SASS, Bootstrap</p>',
        images: [
          {
            src: '/img/portfolio/nulife/webredone_web-design-and-development-agency_nuliferecovery-redesign-image-3.jpg',
            alt: 'webredone web design and development agency nuliferecovery redesign image 3',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/nulife/webredone_web-design-and-development-agency_nuliferecovery-old-page.jpg',
        alt: 'Web Redone case study full image - 0',
      },
      {
        src: '/img/portfolio/nulife/webredone_web-design-and-development-agency_nuliferecovery-redesign.jpg',
        alt: 'Web Redone case study full image - 1',
      },
    ],
    relatedSlugs: ['refugepoint', 'peemz-ecommerce'],
  },
  {
    slug: 'refugepoint',
    title: 'REFUGEPOINT case study - Custom WordPress Website - Web Redone',
    description:
      'Custom Wordpress with twig templating language website. We coded the website based on the web design that 100Danish provided. Large website, heavy ajax use.',
    heading: 'REFUGEPOINT',
    heroImage: '/img/portfolio/refugepoint/map.jpg',
    seo: {
      datePublished: '2018-12-24T21:13:32+00:00',
      dateModified: '2019-09-26T22:40:45+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2018/12/map.jpg',
        width: 1901,
        height: 862,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT REFUGEPOINT',
        html: '<p>Using private funds, RefugePoint was founded in 2005 to identify refugees who fall through the cracks of humanitarian aid. Initially providing life-saving care to HIV+ refugees in Nairobi, Kenya, the agency grew quickly, adding a range of services to support those with the most urgent needs. Over time, RefugePoint developed a unique, full-service response model for assisting urban refugees and facilitating their self-reliance.</p>',
        images: [
          {
            src: '/img/portfolio/refugepoint/ref1.jpg',
            alt: 'Webredone web design & development - RefugePoint website homepage image',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>This is a project done for the 100 Danish web development agency. They needed an &#8220;extra pair of developer&#8217;s hands&#8221; so they reached out to help them build a WordPress website for RefugePoint based on the designs they provided.</p> <p>They needed a total of about 22 pages, including a page with an interactive world map that would show the progress of RefurePoint&#8217;s activities over a timeline, with information popups and modals that open upon hovering/clicking each country with the activity.</p>',
        images: [
          {
            src: '/img/portfolio/refugepoint/map2optimized.gif',
            alt: 'Webredone web design & development - RefugePoint website map image',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>This project was coded in WordPress, but in a starter that 100 Danish provided: A timber-based WordPress starter (Timber is a plugin that enables WordPress to use .twig templates, so it enhances WordPress in a way that it adds a &#8220;separation of concerns&#8221; between logic and views; It makes WordPress behave more or less like a standard MVC system like Laravel for example.).</p> <p>CSS is managed via .sass and javascript is written in modern es6 syntax.</p> <p>The website relies on heavy use of WordPress&#8217; custom post types, custom fields, customizer API and AJAX.</p> <p>The interactive map page is 100% dynamic. Admin is well set to easily add/update/remove countries and activities in the back-end, while on the front-end data for each country and its matching activities are fetched via AJAX and manipulated for further use. One feature that we are most proud of is that for each country, the client doesn&#8217;t need to upload a separate image of the country&#8217;s map to be shown in a modal; what we did, is, we came up with a function that, based on a physics formula that recalculates area, pulls a path from the main SVG map, and clones it into modal. The total number of lines for a map page function is 557.</p> <p><strong>Tech:</strong> WordPress, PHP, Twig, Timber, Javascript(es6), HTML, CSS, Docker</p>',
        images: [
          {
            src: '/img/portfolio/refugepoint/refugeourapproach-2.jpg',
            alt: 'Webredone web design & development - RefugePoint website timeline image',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/refugepoint/rp_our-approach.jpg',
        alt: 'Web Redone case study full image - 0',
      },
      {
        src: '/img/portfolio/refugepoint/map-1.jpg',
        alt: 'Web Redone case study full image - 1',
      },
    ],
    relatedSlugs: ['zakuvavanje', 'bixlabs'],
  },
  {
    slug: 'zakuvavanje',
    title: 'Zakuvavanje case study - Custom WordPress Food Blog - Web Redone',
    description:
      'Case study for a custom WordPress work for a serbian Food blog. Besides web design and development we also did seo and load time optimization.',
    heading: 'Zakuvavanje',
    heroImage:
      '/img/portfolio/zakuvavanje/zakuvavanje_recept_azijska_pileca_krilca1.jpg',
    seo: {
      datePublished: '2018-12-16T22:25:52+00:00',
      dateModified: '2019-09-26T22:46:35+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2018/12/zakuvavanje_recept_azijska_pileca_krilca1.jpg',
        width: 800,
        height: 533,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT ZAKUVAVANJE',
        html: '<p>&#8220;Zakuvavanje is a fine-dining food blog run by two professional chefs and a web developer with a great passion for cooking.&#8221;</p> <p>&#8220;The idea was to create a food blog where the food aficionados would be able to learn something more about the food, sometimes maybe from a bit different angle, about known and not so knows recipes, professional cooking techniques and many more. Zakuvavanje is the result of that idea.&#8221;</p>',
        images: [
          {
            src: '/img/portfolio/zakuvavanje/sec1-2.jpg',
            alt: 'Webredone web design & development - Zakuvavanje website wordpress blog homepage image',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>Idea was to build clean looking and elegant food blog that would stand out from other food blogs in Serbia. In needed some subtle animations and details (like specific category icons for example). </p> <p>Since food blog niche is a highly saturated one, this website needed to stand out from the competition: Good ui/ux, subtle animations, fast loading times and SEO optimizations; to name a few.</p>',
        images: [
          {
            src: '/img/portfolio/zakuvavanje/ezgif.com-optimize-4.gif',
            alt: 'Webredone web design & development - Zakuvavanje website wordpress blog single post image',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>To ensure best optimization as possible and fast loading times, Zakuvavanje was coded from scratch (without front-end frameworks like Bootstrap or Foundation for example). Theme is also coded from scratch, without redundant bloat code. </p> <p>SEO optimizations that we did granted Zakuvavanje score of 90/100 on seositecheckup.com, and load time optimizations made sure that the homepage loads in 1s and has a PageSpeed Score of 98% on gtmetrix.com.</p> <p><strong>Tech:</strong> WordPress, jQuery, HTML, CSS</p>',
        images: [
          {
            src: '/img/portfolio/zakuvavanje/zakuvavanjesec3.jpg',
            alt: 'Webredone web design & development - Zakuvavanje website wordpress blog responsive image',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/zakuvavanje/zakuvavanje_more.jpg',
        alt: 'Web Redone case study full image - 0',
      },
    ],
    relatedSlugs: ['beach-front', 'peemz-ecommerce'],
  },
  {
    slug: 'peemz-ecommerce',
    title: 'Peemz Ecommerce case study- Custom new website - Web Redone',
    description:
      'Custom Web design and development of a web e-commerce platform for a french start-up Peemz. Our team did the front-end part while their team coded back-end.',
    heading: 'Peemz Ecommerce',
    heroImage: '/img/portfolio/peemz-ecommerce/login-boutique-bg-3.jpg',
    seo: {
      datePublished: '2018-12-16T21:12:31+00:00',
      dateModified: '2019-09-26T22:43:46+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2018/12/login-boutique-bg-3.jpg',
        width: 1920,
        height: 1205,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT PEEMZ',
        html: '<p>&#8220;Start-up that empowered independent boutiques to communicate and sell easily via a mobile app and a website. To make it possible for anyone to discover and shop from the best independent boutiques in the world.&#8221;</p> <p>&#8220;Partnered with 150+ independent boutiques and designers in France.&#8221;</p>',
        images: [
          {
            src: '/img/portfolio/peemz-ecommerce/peemzecommercesec1.jpg',
            alt: 'Webredone web design & development - Peemz homepage image',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>Since Peemz already had its mobile application already coded, and they were relying on a back-end coded in Django framework that already had populated database and rest-api end-points, our task was to develop the front-end for the web version of the shop that would later be connected to the back-end by their in-house team. </p> <p>We were about to code about 25 different responsive and optimized pages with various components that could be reused.</p>',
        images: [
          {
            src: '/img/portfolio/peemz-ecommerce/ezgif.com-optimize-3.gif',
            alt: 'Webredone web design & development - Peemz search image',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>Peemz webshop was coded in our standard front-end starter that is based on Bootstrap 4, Sass (with BEM, SMACSS structure and naming conventions), and jQuery. </p> <p>We implemented custom price range-sliders, carousels, logo SVG animation for the homepage, etc.</p> <p>Ordering and payments pages were a bit tricky to do for the mobile view, but we came up with a solution to have &#8220;sticky&#8221; continue button placed at the bottom of the screen, that when clicked, would slide up a sidebar (that is by default shown on the right-hand side on desktop view), so that even in a scenario where a user would have for example 20 products added to cart, wouldn&#8217;t have to scroll all the way to the bottom of the page to continue.</p> <p>Total time needed to finish the project was a bit less than 2 months.</p> <p><strong>Tech:</strong> jQuery, PHP, HTML, CSS</p>',
        images: [
          {
            src: '/img/portfolio/peemz-ecommerce/fullpaymen.jpg',
            alt: 'Webredone web design & development - Peemz cart image',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/peemz-ecommerce/peemz_cart.jpg',
        alt: 'Web Redone case study full image - 0',
      },
      {
        src: '/img/portfolio/peemz-ecommerce/peemz_tour.jpg',
        alt: 'Web Redone case study full image - 1',
      },
    ],
    relatedSlugs: ['dreamhost', 'silipint'],
  },
  {
    slug: 'peemz',
    title: 'Peemz case study - Custom new website coded in PHP - Web Redone',
    description:
      'Web design and development for a french e-commerce and fashion start-up Peemz. We did web design, development and optimization of the website.',
    heading: 'Peemz',
    heroImage: '/img/portfolio/peemz/peemzhero.jpg',
    seo: {
      datePublished: '2018-12-16T16:19:22+00:00',
      dateModified: '2019-09-26T22:42:59+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2018/12/peemzhero.jpg',
        width: 1902,
        height: 870,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT PEEMZ',
        html: '<p>Peemz is a French company that allows boutiques and designers to connect to the world through the mobile experience.</p> <p>&#8220;A world of fashion and beauty shops and designers. At Peemz, you&#8217;ll discover concept stores, creative workshops and quality independent boutiques. Navigate between the latest news or trends of the moment, subscribe to brands and find the rare pearl that you will never see worn by others.&#8221;</p>',
        images: [
          {
            src: '/img/portfolio/peemz/sec1.jpg',
            alt: 'Webredone web design & development - Peemz website homepage image',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>The idea about this project was to develop a simple, but elegant 10 pages presentation website that would serve for marketing purposes before the final webshop website is coded and launched. </p> <p>The website was supposed to be available in 2 languages: French and English. It needed contact forms and available job roles forms.</p> <p>Peemz team provided graphics and copy, and we assembled a nice website for them based on available assets.</p>',
        images: [
          {
            src: '/img/portfolio/peemz/ezgif.com-optimize-2.gif',
            alt: 'Webredone web design & development - Peemz website about us image',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>This was a nice looking and a straight forward project that we completed in about 2 weeks. </p> <p>It is coded in PHP, HTML5, CSS3 and jQuery. For the multilingual part, we opted to use a .JSON file with both English and French translations that were then output to the page files via a short PHP function based on the query param that is set by clicking on a language switcher in the footer.</p> <p>Mailing functionality was also done via PHP that sends emails via a Gmail service.</p> <p>The website also has nice, subtle scroll reveal fade-in animations for the pages&#8217; sections.</p> <p><strong>Tech:</strong> HTML, CSS, jQuery, PHP</p>',
        images: [
          {
            src: '/img/portfolio/peemz/sec3.jpg',
            alt: 'Webredone web design & development - Peemz website form image',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/peemz/fullhome.jpg',
        alt: 'Web Redone case study full image - 0',
      },
      {
        src: '/img/portfolio/peemz/peemz_table.jpg',
        alt: 'Web Redone case study full image - 1',
      },
    ],
    relatedSlugs: ['dreamhost', 'zakuvavanje'],
  },
  {
    slug: 'dreamhost',
    title: 'Dreamhost case study - New custom WordPress blog - Web Redone',
    description:
      'Custom new Wordpress blog coded for Dreamhost. Custom admin options utilizing Wordpress\' customizer api for easy and intuitive "on page" ad management.',
    heading: 'Dreamhost',
    heroImage:
      '/img/portfolio/dreamhost/af85c7c7-7716-483f-aed9-9861cbc5bdf9_Instagram20and20WordPress-750x498.jpg',
    seo: {
      datePublished: '2018-12-15T23:57:47+00:00',
      dateModified: '2019-09-26T22:35:43+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2018/12/af85c7c7-7716-483f-aed9-9861cbc5bdf9_Instagram20and20WordPress-750x498.jpg',
        width: 750,
        height: 498,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT DREAMHOST',
        html: '<p>DreamHost is a Los Angeles-based web hosting provider and domain name registrar.<br /> It was founded in 1996 at Harvey Mudd College in Claremont, California, and registered in 1997.</p> <p>&#8220;We believe in a world where people have the freedom to choose how their digital content is shared, and we foster their success by providing an open web platform of choice.&#8221;</p> <p>&#8220;DreamHost proudly hosts over 1.5 million websites, WordPress blogs, and applications for designers, developers, small businesses, and more.&#8221;</p>',
        images: [
          {
            src: '/img/portfolio/dreamhost/dhb_1.jpg',
            alt: 'Webredone web design & development - Dreamhost blog wordpress homepage image',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>Dreamhost needed their blog redesigned and asked us to code the blog based on the designs that they provided.</p> <p>The aim was to get a more modern look and organization of their content on the blog, also there was a technical aspect of the project, where they wanted to have easier admin management of the ads for their main website from the blog itself. </p> <p>Also, they wanted the blog done from scratch and optimized to ensure fast load times.</p>',
        images: [
          {
            src: '/img/portfolio/dreamhost/dreamhost-customizer.gif',
            alt: 'Webredone web design & development - Dreamhost blog wordpress homepage customizer image',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>We coded the blog on top of our clean WordPress starter that is based on Underscores skeleton theme, our SMACSS and BEM based SCSS structure for component-based CSS and babel that enables us to write modern es6 that works in all browsers due to its javascript transpiling. We also used bootstrap native (to escape jQuery as a dependency) that in the end, we stripped down to only the code we needed (navigation and grid system).</p> <p>We achieved easy and intuitive ad management by utilizing WordPress&#8217; Customizer API and extending the TinyMCE editor with custom buttons that generate shortcodes that are easily adjusted to editor&#8217;s needs (used on blog single templates, for &#8220;in-between the content ads&#8221;).</p> <p>Due to &#8220;close to none&#8221; dependencies and optimizations that we did, we achieved great scores on GTmetrix and Google&#8217;s PageSpeed Insights: 94% score and load time that is under 1.5s. The total homepage size is 658KB.</p> <p><strong>Tech:</strong> WordPress, Javascript (es6), HTML, CSS</p>',
        images: [
          {
            src: '/img/portfolio/dreamhost/sec3dream.jpg',
            alt: 'Webredone web design & development - Dreamhost blog wordpress single image',
          },
          {
            src: '/img/portfolio/dreamhost/customshortcodebtns.jpg',
            alt: 'Webredone web design & development - Dreamhost blog single image',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/dreamhost/dhm1.jpg',
        alt: 'Web Redone case study full image - 0',
      },
    ],
    relatedSlugs: ['zakuvavanje', 'peemz-ecommerce'],
  },
  {
    slug: 'bixlabs',
    title:
      'Bixlabs case study - Custom new website written in PHP - Web Redone',
    description:
      'New website and blog coded for Bixlabs based on their web design. Website itself is static and coded in PHP while the blog is coded in Wordpress.',
    heading: 'Bixlabs',
    heroImage: '/img/portfolio/bixlabs/bixlabshero.jpg',
    seo: {
      datePublished: '2018-12-15T23:37:36+00:00',
      dateModified: '2019-09-26T22:32:51+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2018/12/bixlabshero.jpg',
        width: 1901,
        height: 857,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT BIXLABS',
        html: '<p>Bixlabs is a Montevideo based web and mobile app development company that specializes in technologies such as Swift, Angular and Node.</p>',
        images: [
          {
            src: '/img/portfolio/bixlabs/bix1.jpg',
            alt: 'Webredone web design & development - Bixlabs website homepage image',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>Bixlabs approached us with the need for their site redesigned. Their in-house team did the design and were supposed to code a 10-page website for them with a blog part of it done in WordPress. </p> <p>They also needed an interactive SVG map indication of their offices&#8217; locations.</p>',
        images: [
          {
            src: '/img/portfolio/bixlabs/bixlabs-1.gif',
            alt: 'Webredone web design & development - Bixlabs website map image',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>The website itself is coded in PHP, HTML, scss, and jQuery. It is done from scratch to achieve the best possible loading time results.</p> <p>The interactive map on About Us page is coded via an SVG map, and HTML elements placed on top of the places they have offices in. On hover, popup with the information fades in.</p> <p>Their &#8220;start a project&#8221; form is built with custom coded form elements to make it more intuitive and interactive.</p> <p>The project was completed in something more than a month.</p> <p><strong>Tech:</strong> PHP, jQuery, HTML, CSS, WordPress</p>',
        images: [
          {
            src: '/img/portfolio/bixlabs/bixlabsmobile.jpg',
            alt: 'Webredone web design & development - Bixlabs website menuimage',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/bixlabs/bix1m.jpg',
        alt: 'Web Redone case study full image - 0',
      },
      {
        src: '/img/portfolio/bixlabs/bix2m.jpg',
        alt: 'Web Redone case study full image - 1',
      },
    ],
    relatedSlugs: ['peemz-ecommerce', 'zakuvavanje'],
  },
  {
    slug: 'silipint',
    title:
      'SiliPint case study - Custom WordPress website redesign - Web Redone',
    description:
      'Custom WooCommerce website coded for SiliPint based on the design their team provided. It featureds ACF custom fields and cart gifts logic integration.',
    heading: 'SiliPint',
    heroImage: '/img/portfolio/silipint/candy-cane-hero.jpg',
    seo: {
      datePublished: '2018-12-15T23:04:33+00:00',
      dateModified: '2019-09-26T22:45:54+00:00',
      image: {
        url: 'https://webredone.com/wp-content/uploads/2018/12/candy-cane-hero.jpg',
        width: 1800,
        height: 703,
        type: 'image/jpeg',
      },
    },
    sections: [
      {
        title: 'ABOUT SILIPINT',
        html: '<p>“Wanting to serve beer at his company’s trade show booth to promote Tazlab’s new travel silicone Aqua-Fur Dog Bowl, Rick Fredland discovered an incredible hole in the drinkware market. The simple, durable and versatile silicone material, he thought, could make a perfect pint “glass” marketing piece, if he could customize it.</p> <p>Risks were taken, creativity was encouraged, people forged together, and a company was born.”</p>',
        images: [
          {
            src: '/img/portfolio/silipint/s1.jpg',
            alt: 'Silipint Woocommerce Homepage',
          },
        ],
        reverse: false,
        silver: true,
      },
      {
        title: 'REQUIREMENTS',
        html: '<p>The Silipint team already had the design for their new site, and we were about to code it. The idea behind redesign was all about functionality changes, easier user experience, and more intuitive admin site management.</p> <p>They needed the back-end logic for how the new cart would work: free shipping and different gifts insertion based on what’s the current value of the cart.</p> <p>Second requirement was to have the possibility of selling 2 products on the same product page (Cup as the main product, and a lid, complimentary and optional one), they would get the combined price on product page, but once added to cart, they would be added as 2 separate products for easier management and tracking.</p>',
        images: [
          {
            src: '/img/portfolio/silipint/ezgif.com-optimize-1.gif',
            alt: '',
          },
        ],
        reverse: true,
        silver: false,
      },
      {
        title: 'HOW WE DID IT',
        html: '<p>Gifts for the cart are managed in a custom coded admin page under Woocommerce. Silipint can easily add new rules and tweak the existing ones. They can add a “start” and “stop” checkpoints and the ID of the product that is supposed to insert into cart once the website user reached the set checkpoint. Technically speaking, this was done with WordPress’ settings API and ajax checking and calculation on the front-end on each cart interaction.</p> <p>The product page is built as a variable product. Each main product (cup) has variations that each have their image, name, and price that may differ. Complimentary products (lids), also each having variations (image, name, price), and then attached to the main product under linked products. Then, once saved, combinations screen appears for admin, and he is then able to select the matching image for each cup/lid combination. Those images are used in the slider when matching cup/lid is selected.</p> <p><strong>Tech:</strong> WordPress, Woocommerce, ACF Pro, es6, AJAX</p>',
        images: [
          {
            src: '/img/portfolio/silipint/s3.jpg',
            alt: 'SiliPint Woocommerce Cart Admin Management',
          },
          {
            src: '/img/portfolio/silipint/s4.jpg',
            alt: 'SiliPint Woocommerce custom Product variations and combinations admin management',
          },
        ],
        reverse: false,
        silver: true,
      },
    ],
    moreImages: [
      {
        src: '/img/portfolio/silipint/spm1.jpg',
        alt: 'Web Redone case study full image - 0',
      },
      {
        src: '/img/portfolio/silipint/spimg2.jpg',
        alt: 'Web Redone case study full image - 1',
      },
    ],
    relatedSlugs: ['peemz', 'peemz-ecommerce'],
  },
];

export function getPortfolioCaseStudy(slug: string) {
  return portfolioCaseStudies.find(item => item.slug === slug);
}

export function getRelatedPortfolioCards(slugs: string[]) {
  return slugs
    .map(slug => portfolioCards.find(item => item.slug === slug))
    .filter((item): item is PortfolioCard & { slug: string } => Boolean(item));
}
