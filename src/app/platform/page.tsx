import type { Metadata } from 'next';
import PlatformPageClient from './PlatformPage';

export const metadata: Metadata = {
  title: 'Platform | Plutus Digital Asset',
  description: 'Learn more about our Platform services and offerings.',
  keywords: 'platform, plutus digital, services',
};

export default function Page() {
  return <PlatformPageClient />;
}
