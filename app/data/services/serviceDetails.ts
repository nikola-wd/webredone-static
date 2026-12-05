export interface ServiceImage {
  src: string;
  alt: string;
}

export interface ServiceDetail {
  slug: string;
  /** SEO <title> */
  title: string;
  /**
   * NOTE: live webredone.com service pages emit NO meta description; for
   * exact SEO parity this field is NOT emitted as <meta name="description">.
   * Kept for potential future use.
   */
  description: string;
  /** Yoast dates from the live page (schema + article:modified_time) */
  datePublished: string;
  dateModified: string;
  /** h1 */
  heading: string;
  /** h2 — big statement */
  statement: string;
  /** h3 — supporting line */
  subStatement: string;
  /** capabilities checklist */
  features: string[];
  paragraphs: string[];
  /** optional inline CTA line (e.g. "Like what you see? – GET IN TOUCH") */
  ctaLine?: { pre: string; link: string; href: string };
  heroImage: ServiceImage;
  gallery: ServiceImage[];
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: 'custom-wordpress-development',
    datePublished: '2021-03-12T17:20:51+00:00',
    dateModified: '2022-12-10T20:25:18+00:00',
    title: 'Custom WordPress Development - Web Redone',
    description:
      'Custom WordPress development since 2014 — bespoke Gutenberg-ready themes, 3rd party API integrations, WP REST-API, plus load speed and SEO optimization.',
    heading: 'Custom WordPress Development',
    statement: 'WordPress is the best CMS solution. Fact.',
    subStatement:
      "We've been coding WordPress since 2014, and we don't plan on stopping.",
    features: [
      'Custom Theme Development',
      '3rd party APIs integration',
      'Extending WP REST-API',
      'Load Speed and SEO optimization',
      'Custom Gutenberg block editor',
      'Quality Assurance',
    ],
    paragraphs: [
      'WordPress has been the industry standard CMS for creating custom and scalable websites and we all know it. As of now, 40% of all websites are powered by WordPress.',
      'We value it so much that 90% of our time is dedicated to coding custom WordPress themes based on our in-house-built Gutenberg-ready starter theme.',
      'Little to no plugins are involved in our process (ACF PRO and a few other helper plugins are an exception). We don’t work with premium themes or bloated plugins because we believe having control of the code from the start benefits the end result. jQuery doesn’t exist for us, because we believe it’s the thing of the past and just necessarily adds up to the theme size ending up slowing down the website. We work with ES6, React and Webpack instead.',
      'Since day one of us starting the WordPress project, scalability, ease of use and performance is always what we focus on. The end result is a bug-free, fast and scalable website that is cross-browser and cross-device ready. Our QA process is tested and proven so you’ll end up not needing to do QA yourself in 99% of the cases.',
      'If extending WordPress is what you are after, we got you covered. We’ve worked with Google Maps, Ping Identity, AWS, Mailchimp, SendGrid, HubSpot integrations, and custom “in-site web app coding” to name a few. Really, any integration or even custom WP REST-API coding is what we are comfortable with and do on a daily basis.',
    ],
    ctaLine: { pre: 'Like what you see? – ', link: 'GET IN TOUCH', href: '/contact-us/' },
    heroImage: {
      src: '/img/webredone-services-custom-wordpress-development.jpg',
      alt: 'custom wordpress development services gutenberg - webredone.com',
    },
    gallery: [
      {
        src: '/img/services/webredone.com-custom-wordpress-gutenberg-editor.gif',
        alt: 'custom wordpress theme development with gutenberg block editor - webredone.com',
      },
    ],
  },
  {
    slug: 'javascript-development',
    datePublished: '2021-04-02T10:51:03+00:00',
    dateModified: '2021-06-23T15:14:38+00:00',
    title: 'Javascript Development - Web Redone',
    description:
      'Custom JavaScript development — ES6, React, Vue, Node.js and Express. From UI enhancements and API integrations to full-blown SPA and full-stack apps.',
    heading: 'Javascript Development',
    statement: 'One language to rule them all.',
    subStatement:
      'Whether it is a simple scroll animation or a full-blown app, JS can do it all.',
    features: [
      'ES6, Webpack, Babel, Parcel, Gulp',
      'React, Vue, Next, Nuxt, Firebase',
      'Node.js, Express.js, Strapi, Contentful',
      'REST-API, Google Maps, Three.js, Canvas',
    ],
    paragraphs: [
      'Whether it is simple UI enhancements you are after, 3rd party API integration, or coding a completely custom solution, we are there for you.',
      'Years of experience and countless projects taught us to leverage Javascript’s potential to its maximum.',
      'We write our JS using the ES6 syntax (no jQuery here) and manage via industry-standard tools such as Webpack, gulp, parcel, Babel.',
      'When it comes to organization and optimization, we are all about fast, scalable, and modular code that just works.',
      'Our SPA framework of choice is React and everything in its ecosystem. We love its flexibility and versatility. Vue is right after it.',
    ],
    heroImage: {
      src: '/img/webredone-services-custom-javascript-development.jpg',
      alt: 'webredone.com - services - custom javascript development',
    },
    gallery: [
      {
        src: '/img/portfolio/refugepoint/map2optimized.gif',
        alt: 'Webredone web design & development - RefugePoint website map image',
      },
    ],
  },
  {
    slug: 'web-animation',
    datePublished: '2021-06-23T13:55:43+00:00',
    dateModified: '2021-06-23T15:13:22+00:00',
    title: 'Web Animation - Web Redone',
    description:
      'Web animation by Web Redone — SVG, HTML/CSS and Canvas. Animated icons, parallax, micro-interactions and storytelling, optimized for speed and SEO.',
    heading: 'Web Animation',
    statement: 'Web Animation',
    subStatement: 'SVG, HTML/CSS & Canvas animation',
    features: [
      'Animated Icons',
      'Parallax Effects',
      'Micro Interactions',
      'Storytelling',
    ],
    paragraphs: [
      'Whether you need a simple icon animation, micro-interaction, or a completely custom solution to enhance your brand and tell a story, we got you covered.',
      'We have vast experience animating SVG/HTML and canvas, and we know what technology to use in what context in order to create a smooth animation and preserve fast load times, make it work in any browser and device, and have you now worry about SEO.',
      'Here are some examples. In case you have an idea you want to bring to life on your website, feel free to reach out and we’ll be more than happy to help.',
    ],
    heroImage: {
      src: '/img/webredone-services-custom-web-svg-animation.jpg',
      alt: 'webredone.com - services - Web Animation (SVG, HTML/CSS, Canvas)',
    },
    gallery: [
      {
        src: '/img/portfolio/refugepoint/map2optimized.gif',
        alt: 'Webredone web design & development - RefugePoint website map image',
      },
      {
        src: '/img/services/webredone.com-custom-story-telling-svg-animation.gif',
        alt: 'webredone.com - SVG animation',
      },
      {
        src: '/img/services/webredone.com-tesseract-animation.webm',
        alt: 'webredone.com HTML and CSS animation',
      },
      {
        src: '/img/services/webredone.com-svg-animated-icons.gif',
        alt: 'webredone.com SVG animated icons',
      },
    ],
  },
  {
    slug: 'front-end-development',
    datePublished: '2021-03-13T15:50:32+00:00',
    dateModified: '2021-06-23T15:42:44+00:00',
    title: 'Front-End Development - Web Redone',
    description:
      'Pixel-perfect front-end development — semantic, modular, responsive code. PSD/Figma/Xd/Sketch to HTML, cross-browser and device agnostic.',
    heading: 'Front-End Development',
    statement: 'Pixel-perfect front-end development.',
    subStatement:
      'We transform your design into modular, scalable and responsive front-end code.',
    features: [
      'Pixel-Perfect and browser/device/OS agnostic',
      'Semantic, modular, optimized',
      'Smooth transitions and hover effects',
      'SCSS, BEM, OOCSS, SMACSS',
      'PSD (Figma, Xd, Sketch, AI) to HTML',
      'HTML, CSS, SCSS, ES6, Gatsby, Gulp, Webpack',
    ],
    paragraphs: [
      'It’s where it starts and it is an integral part of any website, web app, E-comm, CMS, and similar solutions.',
      'When done right, it can easily be integrated into any CSM or framework of choice. We’ve been doing it since 2013 and we always focus on modularity, scalability, and optimization which is achieved by following the industry-standard proven principles and methodologies such as BEM, OOCSS, SMACSS, JS modules to name a few combined with years of experience.',
      'Our front-ends are bug-free, cross-browser/device/OS agnostic, which means they will look and behave the same in any environment.',
      '99% of the time we do it with our in-house-built mini-framework to avoid bloated and redundant code, but if you prefer UI frameworks such as Bootstrap, Bulma, Foundation, or something else, we adapt quickly.',
    ],
    heroImage: {
      src: '/img/webredone-services-custom-front-end-development.jpg',
      alt: 'webredone.com - services - custom front-end development',
    },
    gallery: [
      {
        src: '/img/services/vscode.jpg',
        alt: 'custom front-end development webredone.com',
      },
    ],
  },
];

export function getServiceDetail(slug: string) {
  return serviceDetails.find(s => s.slug === slug);
}
