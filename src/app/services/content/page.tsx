import type { Metadata } from 'next';
import ContentCreationPageClient from './ContentCreationPage';

export const metadata: Metadata = {
  title: 'Content | Plutus Digital Asset',
  description: 'Learn more about our Content services and offerings.',
  keywords: 'content, plutus digital, services',
};

export default function Page() {
  return <ContentCreationPageClient />;
}
