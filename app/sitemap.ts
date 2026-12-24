import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { businessAreas } from '@/lib/content/business'
import { marketsUpdated, regionalMarkets } from '@/lib/content/markets'
import { articles, articlePath } from '@/lib/content/articles'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const marketDate = new Date(`${marketsUpdated}T00:00:00.000Z`)

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/business'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/regional-markets'), lastModified: marketDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/insights'), lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: absoluteUrl('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/leadership'), lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: absoluteUrl('/sustainability'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: absoluteUrl('/contact'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/privacy-policy'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: absoluteUrl('/terms'), lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ]

  const businessRoutes: MetadataRoute.Sitemap = businessAreas.map((area) => ({
    url: absoluteUrl(`/business/${area.slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const marketRoutes: MetadataRoute.Sitemap = regionalMarkets.map((market) => ({
    url: absoluteUrl(`/regional-markets/${market.slug}`),
    lastModified: marketDate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: absoluteUrl(articlePath(article.slug)),
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...businessRoutes, ...marketRoutes, ...articleRoutes]
}
