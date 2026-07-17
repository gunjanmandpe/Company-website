import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://plutusdigital.com'

  const routes = [
    '',
    '/about',
    '/contact',
    '/solutions',
    '/platform',
    '/blogs',
    '/political',
    '/services/branding',
    '/services/content',
    '/services/performance',
    '/services/seo',
    '/services/social-media',
    '/services/web',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))
}
