import type { Article } from '../types'
import { crudeArticles } from './crude'
import { refiningArticles } from './refining'
import { productArticles } from './products'
import { industryArticles } from './industry'

export const articles: Article[] = [
  ...crudeArticles,
  ...refiningArticles,
  ...productArticles,
  ...industryArticles,
].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

export const articleCategories = [
  'Global Markets',
  'Crude Oil',
  'Refining',
  'Products',
  'Petrochemicals',
  'Infrastructure',
  'Logistics',
  'Technology',
  'Safety',
  'Sustainability',
  'Regional Markets',
] as const

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}

export function getRelatedArticles(article: Article, limit = 3) {
  const explicit = article.related
    .map((slug) => getArticle(slug))
    .filter((item): item is Article => Boolean(item))

  if (explicit.length >= limit) return explicit.slice(0, limit)

  const fallback = articles.filter(
    (item) =>
      item.slug !== article.slug &&
      !explicit.some((picked) => picked.slug === item.slug) &&
      (item.category === article.category || item.sections.some((s) => article.sections.some((t) => t.heading === s.heading))),
  )

  return [...explicit, ...fallback].slice(0, limit)
}

export function getFeaturedArticles(limit = 3) {
  const featured = articles.filter((article) => article.featured)
  return [...featured, ...articles.filter((a) => !a.featured)]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit)
}

export function getReadingTime(article: Article) {
  const words = [
    ...article.intro,
    ...article.keyTakeaways,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
      section.callout?.body ?? '',
      ...(section.table ? section.table.rows.flat() : []),
    ]),
    ...(article.faqs ?? []).flatMap((faq) => [faq.question, faq.answer]),
  ]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length

  return Math.max(2, Math.round(words / 190))
}

export function formatArticleDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function articlePath(slug: string) {
  return `/insights/${slug}`
}

export { crudeArticles, refiningArticles, productArticles, industryArticles }
