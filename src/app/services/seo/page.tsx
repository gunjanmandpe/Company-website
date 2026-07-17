import type { Metadata } from 'next';
import SEOPageClient from './SEOPage';

export const metadata: Metadata = {
  title: 'Seo | Plutus Digital Asset',
  description: 'Learn more about our Seo services and offerings.',
  keywords: 'seo, plutus digital, services',
};

export default function Page() {
  return <SEOPageClient />;
}
