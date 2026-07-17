import type { Metadata } from 'next';
import WebDevelopmentPageClient from './WebDevelopmentPage';

export const metadata: Metadata = {
  title: 'Web | Plutus Digital Asset',
  description: 'Learn more about our Web services and offerings.',
  keywords: 'web, plutus digital, services',
};

export default function Page() {
  return <WebDevelopmentPageClient />;
}
