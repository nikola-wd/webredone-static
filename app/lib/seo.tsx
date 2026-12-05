import type { Metadata } from 'next';

/**
 * SEO parity layer with the live WordPress/Yoast site.
 *
 * Reproduces, verbatim, what Yoast emits on webredone.com for every migrated
 * page: the JSON-LD @graph (WebPage/CollectionPage + ImageObject +
 * BreadcrumbList + WebSite + Organization), canonical, robots, the short
 * og:title convention, article:publisher / article:modified_time, and
 * twitter card values.
 */

export const SITE_URL = 'https://webredone.com';

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Web Redone',
  description: 'Full-stack web design and development agency',
  publisher: { '@id': `${SITE_URL}/#organization` },
  potentialAction: [
    {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/?s={search_term_string}`,
      },
      'query-input': {
        '@type': 'PropertyValueSpecification',
        valueRequired: true,
        valueName: 'search_term_string',
      },
    },
  ],
  inLanguage: 'en',
};

const ORGANIZATION_NODE = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Web Redone',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    inLanguage: 'en',
    '@id': `${SITE_URL}/#/schema/logo/image/`,
    url: `${SITE_URL}/wp-content/uploads/2019/02/logo.png`,
    contentUrl: `${SITE_URL}/wp-content/uploads/2019/02/logo.png`,
    width: 241,
    height: 62,
    caption: 'Web Redone',
  },
  image: { '@id': `${SITE_URL}/#/schema/logo/image/` },
  sameAs: [
    'https://www.facebook.com/webredone/',
    'https://x.com/webredone',
    'https://www.instagram.com/webredone/',
    'https://www.linkedin.com/company/webredone/',
  ],
};

export interface SeoImage {
  url: string;
  width: number;
  height: number;
  /** mime type, e.g. "image/jpeg" */
  type: string;
  /** WP media caption — only present where live Yoast emits one */
  caption?: string;
}

export interface Crumb {
  name: string;
  /** absolute URL; omit on the final crumb (Yoast convention) */
  item?: string;
}

export interface PageSeo {
  /** path with trailing slash, e.g. "/services/" */
  path: string;
  /** exact <title> */
  title: string;
  /** meta description (omit if live page has none) */
  description?: string;
  /** short og:title (Yoast uses the raw post title, e.g. "Home") */
  ogTitle: string;
  /** "website" (home, archives) or "article" (WP pages/posts) */
  ogType: 'website' | 'article';
  /** schema page node type; Yoast uses an array for the blog archive */
  pageType?: 'WebPage' | 'CollectionPage' | ['WebPage', 'CollectionPage'];
  datePublished?: string;
  dateModified?: string;
  breadcrumbs: Crumb[];
  /** primary image: schema ImageObject (+ og:image when ogImage true) */
  image?: SeoImage;
  /** whether to also emit og:image meta (portfolio archive: schema-only) */
  ogImage?: boolean;
  /** home only: WebPage.about -> Organization */
  aboutOrg?: boolean;
  /**
   * emit article:publisher/article:modified_time meta; defaults to true for
   * article og:type and the home page (blog archive: og:type article but NO
   * article:* meta on live — set false)
   */
  articleMeta?: boolean;
}

function buildGraph(seo: PageSeo) {
  const url = `${SITE_URL}${seo.path}`;

  const page: Record<string, unknown> = {
    '@type': seo.pageType ?? 'WebPage',
    '@id': url,
    url,
    name: seo.title,
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };
  if (seo.aboutOrg) page.about = { '@id': `${SITE_URL}/#organization` };
  if (seo.image) {
    page.primaryImageOfPage = { '@id': `${url}#primaryimage` };
    page.image = { '@id': `${url}#primaryimage` };
    page.thumbnailUrl = seo.image.url;
  }
  if (seo.datePublished) page.datePublished = seo.datePublished;
  if (seo.dateModified) page.dateModified = seo.dateModified;
  if (seo.description) page.description = seo.description;
  page.breadcrumb = { '@id': `${url}#breadcrumb` };
  page.inLanguage = 'en';
  if ((seo.pageType ?? 'WebPage') === 'WebPage') {
    page.potentialAction = [{ '@type': 'ReadAction', target: [url] }];
  }

  const nodes: Record<string, unknown>[] = [page];

  if (seo.image) {
    nodes.push({
      '@type': 'ImageObject',
      inLanguage: 'en',
      '@id': `${url}#primaryimage`,
      url: seo.image.url,
      contentUrl: seo.image.url,
      width: seo.image.width,
      height: seo.image.height,
      ...(seo.image.caption ? { caption: seo.image.caption } : {}),
    });
  }

  nodes.push({
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: seo.breadcrumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      ...(crumb.item ? { item: crumb.item } : {}),
    })),
  });

  nodes.push(WEBSITE_NODE, ORGANIZATION_NODE);

  return { '@context': 'https://schema.org', '@graph': nodes };
}

/**
 * Renders the Yoast-style JSON-LD graph plus the article:* meta that the
 * Next Metadata API cannot express (React 19 hoists these into <head>).
 *
 * SECURITY: the injected JSON is built exclusively from static,
 * developer-authored data in this repo (no user/request input anywhere in
 * PageSeo). Forward slashes are escaped (`<\/script>`), so the payload can
 * never terminate the script tag. This mirrors the official Next.js JSON-LD
 * guidance, which uses the same mechanism.
 */
export function SchemaGraph(seo: PageSeo) {
  // Yoast escapes forward slashes in its JSON output; mirror it.
  const json = JSON.stringify(buildGraph(seo)).replace(/\//g, '\\/');
  const isArticleLike =
    seo.articleMeta ?? (seo.ogType === 'article' || seo.path === '/');

  return (
    <>
      <script
        type="application/ld+json"
        className="yoast-schema-graph"
        // eslint-disable-next-line react/no-danger -- static JSON-LD, see note above
        dangerouslySetInnerHTML={{ __html: json }}
      />
      {isArticleLike && (
        <meta
          property="article:publisher"
          content="https://www.facebook.com/webredone/"
        />
      )}
      {isArticleLike && seo.dateModified && (
        <meta property="article:modified_time" content={seo.dateModified} />
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Blog posts — Yoast Article graph                                     */
/* ------------------------------------------------------------------ */

import type { BlogPostMeta } from './blog';

// Yoast's stable person @ids + gravatars per live author.
const AUTHORS: Record<string, { id: string; gravatar: string }> = {
  admin: {
    id: `${SITE_URL}/#/schema/person/039cb8ccb528e2602faf502408b0b42c`,
    gravatar:
      'https://secure.gravatar.com/avatar/bc3f8c9eb8c1e094cbe7a2e7221c113f82b31793b2f414c30bf71799fc20c805?s=96&d=mm&r=g',
  },
  andjela: {
    id: `${SITE_URL}/#/schema/person/92347b29d3159db71cfc3c299a10a629`,
    gravatar:
      'https://secure.gravatar.com/avatar/fe42f06462b8f052182b6ffa349123e0208e3a3092a636a179bc5d3803b148e1?s=96&d=mm&r=g',
  },
};

function buildPostGraph(post: BlogPostMeta) {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  // Live Yoast quirk support (use-react post): several @ids/targets reference
  // a stale sibling URL. `ref` is what those pointers use; own `url` stays on
  // WebPage @id, isPartOf and mainEntityOfPage — mirroring live byte-for-byte.
  const ref = post.schemaRefUrl ?? url;
  // Schema primary image can differ from og:image (starter-theme post).
  const sImg = post.schemaImage ?? post.image;
  const person = AUTHORS[post.author] ?? AUTHORS.admin;

  const article: Record<string, unknown> = {
    '@type': 'Article',
    '@id': `${ref}#article`,
    isPartOf: { '@id': url },
    author: { name: post.author, '@id': person.id },
    headline: post.headline,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    mainEntityOfPage: { '@id': url },
    wordCount: post.wordCount,
    commentCount: 0,
    publisher: { '@id': `${SITE_URL}/#organization` },
    image: { '@id': `${ref}#primaryimage` },
    thumbnailUrl: sImg.url,
    inLanguage: 'en',
    potentialAction: [
      { '@type': 'CommentAction', name: 'Comment', target: [`${ref}#respond`] },
    ],
  };

  const webPage: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': url,
    url: ref,
    name: post.title,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    primaryImageOfPage: { '@id': `${ref}#primaryimage` },
    image: { '@id': `${ref}#primaryimage` },
    thumbnailUrl: sImg.url,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    ...(post.metaDescription ? { description: post.metaDescription } : {}),
    breadcrumb: { '@id': `${ref}#breadcrumb` },
    inLanguage: 'en',
    potentialAction: [{ '@type': 'ReadAction', target: [ref] }],
  };

  const imageObject: Record<string, unknown> = {
    '@type': 'ImageObject',
    inLanguage: 'en',
    '@id': `${ref}#primaryimage`,
    url: sImg.url,
    contentUrl: sImg.url,
    width: sImg.width,
    height: sImg.height,
    ...(sImg.caption ? { caption: sImg.caption } : {}),
  };

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${ref}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: post.headline },
    ],
  };

  const personNode = {
    '@type': 'Person',
    '@id': person.id,
    name: post.author,
    image: {
      '@type': 'ImageObject',
      inLanguage: 'en',
      '@id': person.gravatar,
      url: person.gravatar,
      contentUrl: person.gravatar,
      caption: post.author,
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      article,
      webPage,
      imageObject,
      breadcrumb,
      WEBSITE_NODE,
      ORGANIZATION_NODE,
      personNode,
    ],
  };
}

/**
 * JSON-LD + article meta for a blog post. Same safety properties as
 * SchemaGraph above: static repo-authored data only, `/` escaped.
 */
export function PostSchemaGraph({ post }: { post: BlogPostMeta }) {
  const json = JSON.stringify(buildPostGraph(post)).replace(/\//g, '\\/');
  return (
    <>
      <script
        type="application/ld+json"
        className="yoast-schema-graph"
        // eslint-disable-next-line react/no-danger -- static JSON-LD, see SchemaGraph note
        dangerouslySetInnerHTML={{ __html: json }}
      />
      <meta
        property="article:publisher"
        content="https://www.facebook.com/webredone/"
      />
    </>
  );
}

/** Head metadata for a blog post, matching live Yoast output. */
export function buildPostMetadata(post: BlogPostMeta): Metadata {
  const url = `${SITE_URL}/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.metaDescription || null,
    alternates: { canonical: url },
    openGraph: {
      locale: 'en_US',
      type: 'article',
      title: post.ogTitle,
      ...(post.ogDescription ? { description: post.ogDescription } : {}),
      url,
      siteName: 'Web Redone',
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      images: [
        {
          url: post.image.url,
          width: post.image.width,
          height: post.image.height,
          type: post.image.type,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      // Most live posts have no twitter:title; when absent Next falls back
      // to the og/page title (extra tag = known acceptable delta).
      ...(post.twitterTitle ? { title: post.twitterTitle } : {}),
      creator: '@webredone',
      site: '@webredone',
    },
    other: {
      'twitter:label1': 'Written by',
      'twitter:data1': post.author,
      'twitter:label2': 'Est. reading time',
      'twitter:data2': post.readingTime,
    },
  };
}

/** Metadata matching live Yoast head output for a page. */
export function buildPageMetadata(seo: PageSeo): Metadata {
  const url = `${SITE_URL}${seo.path}`;
  return {
    title: seo.title,
    // `null` explicitly clears the root-layout default so pages that have no
    // meta description on live (service singles, portfolio archive) emit none.
    description: seo.description ?? null,
    alternates: { canonical: url },
    openGraph: {
      locale: 'en_US',
      type: seo.ogType,
      title: seo.ogTitle,
      ...(seo.description ? { description: seo.description } : {}),
      url,
      siteName: 'Web Redone',
      ...(seo.image && seo.ogImage
        ? {
            images: [
              {
                url: seo.image.url,
                width: seo.image.width,
                height: seo.image.height,
                type: seo.image.type,
              },
            ],
          }
        : {}),
    },
  };
}
