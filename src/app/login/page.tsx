import type { Metadata } from 'next';
import LoginPageClient from './LoginPage';

export const metadata: Metadata = {
  title: 'Login | Plutus Digital Asset',
  description: 'Learn more about our Login services and offerings.',
  keywords: 'login, plutus digital, services',
};

export default function Page() {
  return <LoginPageClient />;
}
