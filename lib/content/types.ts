export type ContentTable = {
  caption?: string
  headers: string[]
  rows: string[][]
}

export type ContentSection = {
  id?: string
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  table?: ContentTable
  callout?: { title: string; body: string }
}

export type SourceReference = {
  label: string
  href: string
}

export type Faq = {
  question: string
  answer: string
}

export type Highlight = {
  title: string
  description: string
}

export type BusinessArea = {
  slug: string
  title: string
  cardTitle?: string
  tagline: string
  excerpt: string
  image: string
  imageAlt: string
  metaTitle: string
  metaDescription: string
  primaryKeyword: string
  searchIntent: string
  keywords: string[]
  overview: string[]
  highlights: Highlight[]
  sections: ContentSection[]
  perspective: string
  related: string[]
  sources: SourceReference[]
  faqs: Faq[]
}

export type MarketFact = {
  label: string
  value: string
  note?: string
}

export type MarketHub = {
  name: string
  role: string
}

export type RegionalMarket = {
  slug: string
  name: string
  shortName: string
  image: string
  imageAlt: string
  eyebrow: string
  summary: string
  metaTitle: string
  metaDescription: string
  primaryKeyword: string
  searchIntent: string
  keywords: string[]
  intro: string[]
  facts: MarketFact[]
  sections: ContentSection[]
  hubs: MarketHub[]
  outlook: string[]
  related: string[]
  sources: SourceReference[]
  faqs: Faq[]
  map: {
    lat: number
    lng: number
    zoom: number
    pins: { label: string; lat: number; lng: number; kind: 'capital' | 'hub' }[]
  }
}

export type ArticleSection = {
  id?: string
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  table?: ContentTable
  callout?: { title: string; body: string }
}

export type Article = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  category: string
  primaryKeyword: string
  searchIntent: string
  keywords: string[]
  publishedAt: string
  updatedAt: string
  image: string
  imageAlt: string
  authors: string[]
  featured?: boolean
  intro: string[]
  keyTakeaways: string[]
  sections: ArticleSection[]
  references: SourceReference[]
  related: string[]
  faqs?: Faq[]
  disclaimer?: string
}
