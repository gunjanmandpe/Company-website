import type { Metadata } from 'next';
import BrandingPageClient from './BrandingPage';

export const metadata: Metadata = {
  title: 'Branding & Design Services',
  description: 'Transform your business with our professional branding and design services.',
  // Here is where you can add specific keywords for this page!
  keywords: 'branding agency, logo design, brand identity, visual design, Plutus Digital branding',
};

export default function Page() {
  return <BrandingPageClient />;
}
