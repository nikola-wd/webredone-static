import type { Metadata } from 'next';
import {
  getLegalDoc,
  LegalPage,
  legalSeo,
} from '@/app/components/Sections/LegalPage';
import { buildPageMetadata } from '@/app/lib/seo';

export function generateMetadata(): Metadata {
  return buildPageMetadata(legalSeo(getLegalDoc('privacy-policy').meta));
}

export default function PrivacyPolicyPage() {
  return <LegalPage slug="privacy-policy" />;
}
