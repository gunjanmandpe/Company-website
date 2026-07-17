import type { Metadata } from 'next';
import PerformanceMarketingPageClient from './PerformanceMarketingPage';

export const metadata: Metadata = {
  title: 'Performance | Plutus Digital Asset',
  description: 'Learn more about our Performance services and offerings.',
  keywords: 'performance, plutus digital, services',
};

export default function Page() {
  return <PerformanceMarketingPageClient />;
}
