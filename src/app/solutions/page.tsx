import type { Metadata } from 'next';
import SolutionsPageClient from './SolutionsPage';

export const metadata: Metadata = {
  title: 'Solutions | Plutus Digital Asset',
  description: 'Learn more about our Solutions services and offerings.',
  keywords: 'solutions, plutus digital, services',
};

export default function Page() {
  return <SolutionsPageClient />;
}
