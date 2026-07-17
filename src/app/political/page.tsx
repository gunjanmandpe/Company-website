import type { Metadata } from 'next';
import PoliticalPageClient from './PoliticalPage';

export const metadata: Metadata = {
  title: 'Political | Plutus Digital Asset',
  description: 'Learn more about our Political services and offerings.',
  keywords: 'political, plutus digital, services',
};

export default function Page() {
  return <PoliticalPageClient />;
}
