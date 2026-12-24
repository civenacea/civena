import type { Metadata } from 'next'
import { siteConfig } from './site'

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path
  return `${siteConfig.url}${path.startsWith('/') ? path : `/${path}`}`
}

type MetadataInput = {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  noIndex?: boolean
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  image = '/opengraph-image',
  imageAlt = 'CIVENA ENERGY — Energy Beyond Boundaries',
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  noIndex,
}: MetadataInput): Metadata {
  const url = absoluteUrl(path)
  const imageUrl = absoluteUrl(image)

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: { 'en': url, 'x-default': url },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
      ...(type === 'article'
        ? {
            publishedTime,
            modifiedTime,
            authors: authors ?? ['CIVENA ENERGY Editorial'],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    foundingDate: siteConfig.founded,
    knowsAbout: [
      'Crude oil markets',
      'Oil refining',
      'Petroleum products',
      'Petrochemicals',
      'Energy infrastructure',
      'Energy logistics',
      'Energy market intelligence',
    ],
    founder: {
      '@type': 'Person',
      name: siteConfig.ceo.name,
      jobTitle: siteConfig.ceo.role,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'inquiries',
      email: siteConfig.email,
      availableLanguage: ['English'],
    },
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: 'en',
    publisher: { '@id': `${siteConfig.url}/#organization` },
  }
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  }
}

type ArticleJsonLdInput = {
  title: string
  description: string
  path: string
  image: string
  publishedAt: string
  updatedAt: string
  section: string
  keywords: string[]
  author?: string
}

export function articleJsonLd(article: ArticleJsonLdInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: [absoluteUrl(article.image)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'en',
    articleSection: article.section,
    keywords: article.keywords.join(', '),
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(article.path) },
    author: {
      '@type': 'Organization',
      name: article.author ?? 'CIVENA ENERGY Editorial',
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  }
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.ceo.name,
    jobTitle: siteConfig.ceo.role,
    worksFor: { '@id': `${siteConfig.url}/#organization` },
    url: absoluteUrl('/leadership'),
  }
}
