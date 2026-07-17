import type { Metadata } from 'next'
import ClientLayoutWrapper from './ClientLayoutWrapper'

export const metadata: Metadata = {
  metadataBase: new URL('https://plutusdigital.com'),
  title: {
    default: 'Plutus Digital Asset | Digital Marketing Agency',
    template: '%s | Plutus Digital Asset'
  },
  description: 'Plutus Digital Asset delivers SEO, social media marketing, branding, web development, and performance marketing services for growing businesses.',
  keywords: 'digital marketing agency, SEO services, social media marketing, branding agency, performance marketing, web development, digital marketing company',
  openGraph: {
    title: 'Plutus Digital Asset | Digital Marketing Agency',
    description: 'Plutus Digital Asset delivers SEO, social media marketing, branding, web development, and performance marketing services for growing businesses.',
    url: 'https://plutusdigital.com',
    siteName: 'Plutus Digital Asset',
    images: [
      {
        url: '/Banner.png',
        width: 1200,
        height: 630,
        alt: 'Plutus Digital Asset Banner',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plutus Digital Asset | Digital Marketing Agency',
    description: 'Plutus Digital Asset delivers SEO, social media marketing, branding, web development, and performance marketing services for growing businesses.',
    images: ['/Banner.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ClientLayoutWrapper>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  )
}
