import type { Metadata } from 'next';
import { HomeClients } from '../components/Home/HomeClients';
import { HomeHero } from '../components/Home/HomeHero';
import { HomeWhatWeDo } from '../components/Home/HomeWhatWeDo';
import { HomeWhoWeWorkWith } from '../components/Home/HomeWhoWeWorkWith';
import { HomeWhyWebredone } from '../components/Home/HomeWhyWebredone';
import { ContactCTA } from '../components/Sections/ContactCTA';
import { ThemeRedoneEntry } from '../components/ThemeRedoneEntry';
import {
  buildPageMetadata,
  SchemaGraph,
  type PageSeo,
} from '../lib/seo';

const seo: PageSeo = {
  path: '/',
  title: 'Full Stack Web Design & Development Agency - Web Redone',
  description:
    'Full Stack Web Development Agency specialized in crafting custom web solutions: Custom WordPress Gutenberg Websites, Node & React Apps.',
  ogTitle: 'Home',
  ogType: 'website',
  datePublished: '2018-11-19T15:11:02+00:00',
  dateModified: '2022-08-21T19:21:40+00:00',
  breadcrumbs: [{ name: 'Home' }],
  aboutOrg: true,
};

export const metadata: Metadata = buildPageMetadata(seo);

export default function Home() {
  return (
    <div>
      <SchemaGraph {...seo} />
      <HomeHero />
      <HomeWhatWeDo />
      <ThemeRedoneEntry />
      <HomeWhoWeWorkWith />
      <HomeWhyWebredone />
      <HomeClients />
      <ContactCTA />
    </div>
  );
}
