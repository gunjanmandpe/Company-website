import type { Metadata } from 'next';
import HomePageClient from './HomePage';

export const metadata: Metadata = {
  title: 'Home | Plutus Digital Asset',
  description: 'Learn more about our Home services and offerings.',
  keywords: 'home, plutus digital, services',
};

export default function Page() {
  return <HomePageClient />;
}
