import type { Metadata } from 'next';
import ContactPageClient from './ContactPage';

export const metadata: Metadata = {
  title: 'Contact | Plutus Digital Asset',
  description: 'Learn more about our Contact services and offerings.',
  keywords: 'contact, plutus digital, services',
};

export default function Page() {
  return <ContactPageClient />;
}
