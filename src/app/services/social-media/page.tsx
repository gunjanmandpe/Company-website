import type { Metadata } from 'next';
import SocialMediaPageClient from './SocialMediaPage';

export const metadata: Metadata = {
  title: 'Social-media | Plutus Digital Asset',
  description: 'Learn more about our Social-media services and offerings.',
  keywords: 'social-media, plutus digital, services',
};

export default function Page() {
  return <SocialMediaPageClient />;
}
