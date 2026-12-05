import type { Metadata } from 'next';
import {
  getLegalDoc,
  LegalPage,
  legalSeo,
} from '@/app/components/Sections/LegalPage';
import { buildPageMetadata } from '@/app/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata(legalSeo(getLegalDoc('terms-of-use').meta));
}

export default function TermsOfUsePage() {
  return <LegalPage slug="terms-of-use" />;
}
