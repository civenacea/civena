import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import {
  articleCategories,
  articlePath,
  articles,
  formatArticleDate,
  getReadingTime,
} from '@/lib/content/articles'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { ArticleCard } from '@/components/article-card'
import { Reveal } from '@/components/reveal'
import { CtaBand } from '@/components/cta-band'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Insights & Analysis | Global Energy Markets | CIVENA ENERGY',
  description:
    'Energy insights and analysis from CIVENA ENERGY: Persian Gulf oil markets, crude oil grades, refining processes, petroleum products, petrochemicals, energy logistics and sustainability.',
  path: '/insights',
  keywords: [
    'energy insights',
    'oil market analysis',
    'global energy markets',
    'crude oil grades',
    'petroleum refining process',
    'energy market intelligence',
  ],
  image: '/images/market-intelligence.webp',
  imageAlt: 'Operators monitoring process screens inside a refinery control room at night',
})

type PageProps = {
  searchParams: Promise<{ category?: string }>
}

export default async function InsightsPage({ searchParams }: PageProps) {
  const { category } = await searchParams
  const activeCategory =
    category && articleCategories.includes(category as (typeof articleCategories)[number]) ? category : 'All'

  const filtered = activeCategory === 'All' ? articles : articles.filter((article) => article.category === activeCategory)
  const [lead, ...rest] = filtered

  return (
    <>
      <PageHero
        eyebrow="Insights & analysis"
        title="Perspectives on global energy."
        description="Clear, well-sourced explainers on crude oil, refining, petroleum products, petrochemicals, infrastructure and the forces moving world energy markets."
        image="/images/market-intelligence.webp"
        imageAlt="Operators monitoring process screens inside a refinery control room at night"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Insights', href: '/insights' },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-editorial">
          <nav aria-label="Filter insights by category" className="flex flex-wrap gap-2">
            <Link
              href="/insights"
              scroll={false}
              aria-current={activeCategory === 'All' ? 'page' : undefined}
              className={cn(
                'border px-4 py-2 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors',
                activeCategory === 'All'
                  ? 'border-navy bg-navy text-background'
                  : 'border-border bg-card text-foreground/75 hover:border-gold hover:text-gold-ink',
              )}
            >
              All insights
              <span className="ml-2 text-[0.6rem] opacity-60">{articles.length}</span>
            </Link>
            {articleCategories.map((cat) => {
              const count = articles.filter((article) => article.category === cat).length
              if (count === 0) return null
              const active = activeCategory === cat
              return (
                <Link
                  key={cat}
                  href={`/insights?category=${encodeURIComponent(cat)}`}
                  scroll={false}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'border px-4 py-2 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors',
                    active
                      ? 'border-navy bg-navy text-background'
                      : 'border-border bg-card text-foreground/75 hover:border-gold hover:text-gold-ink',
                  )}
                >
                  {cat}
                  <span className="ml-2 text-[0.6rem] opacity-60">{count}</span>
                </Link>
              )
            })}
          </nav>

          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-5">
            <h2 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {activeCategory === 'All' ? 'Latest insights' : activeCategory}
            </h2>
            <p className="text-xs text-muted-foreground">
              Showing {filtered.length} {filtered.length === 1 ? 'article' : 'articles'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>
          </div>

          {lead && (
            <Reveal className="mt-12">
              <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <Link href={articlePath(lead.slug)} className="relative block aspect-[16/10] overflow-hidden bg-navy">
                    <Image
                      src={lead.image}
                      alt={lead.imageAlt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      quality={80}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute left-5 top-5 bg-navy/85 px-3 py-1.5 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
                      Featured · {lead.category}
                    </span>
                  </Link>
                </div>
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <time dateTime={lead.publishedAt}>{formatArticleDate(lead.publishedAt)}</time>
                    <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                    <span>{getReadingTime(lead)} min read</span>
                  </div>
                  <h3 className="display-md mt-3">
                    <Link href={articlePath(lead.slug)} className="text-foreground transition-colors hover:text-gold-ink">
                      {lead.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">{lead.metaDescription}</p>
                  <Link
                    href={articlePath(lead.slug)}
                    className="mt-6 inline-flex items-center gap-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold-ink"
                  >
                    <span className="link-underline pb-1">Read article</span>
                    <ArrowUpRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article, index) => (
                <Reveal key={article.slug} delay={(index % 3) * 0.06} className="h-full">
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="mt-12 border border-border bg-card p-10 text-center">
              <p className="font-display text-xl font-bold text-foreground">No articles in this category yet.</p>
              <Link href="/insights" className="mt-4 inline-block text-sm text-gold-ink underline decoration-gold underline-offset-4">
                View all insights
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-border bg-muted/50 py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Editorial standards"
            title="Analysis you can trace."
            description="Our articles are educational and informational. They are compiled from public sources, dated and reviewed; they are not trading recommendations or investment advice. Where current figures matter, we link to primary data so you can verify the latest values."
          />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
