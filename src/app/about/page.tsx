import type { Metadata } from 'next';
import AboutPageClient from './AboutPage';

export const metadata: Metadata = {
  title: 'About | Plutus Digital Asset',
  description: 'Learn more about our About services and offerings.',
  keywords: 'about, plutus digital, services',
};

export default function Page() {
  return <AboutPageClient />;
}
