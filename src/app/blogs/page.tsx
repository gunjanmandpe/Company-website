import type { Metadata } from 'next';
import BlogsPageClient from './BlogsPage';

export const metadata: Metadata = {
  title: 'Blogs | Plutus Digital Asset',
  description: 'Learn more about our Blogs services and offerings.',
  keywords: 'blogs, plutus digital, services',
};

export default function Page() {
  return <BlogsPageClient />;
}
