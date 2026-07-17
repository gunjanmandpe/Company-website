import type { Metadata } from 'next';
import BlogDetailPageClient from './BlogDetailPage';

export const metadata: Metadata = {
  title: '[blogId] | Plutus Digital Asset',
  description: 'Learn more about our [blogId] services and offerings.',
  keywords: '[blogid], plutus digital, services',
};

export default async function Page({ params }: { params: Promise<{ blogId: string }> }) {
  const { blogId } = await params;
  return <BlogDetailPageClient blogId={blogId} />;
}
