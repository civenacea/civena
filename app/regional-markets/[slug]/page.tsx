import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { buildMetadata, faqJsonLd } from '@/lib/seo'
import { getMarket, marketSlugs, marketsUpdated, regionalMarkets } from '@/lib/content/markets'
import { PageHero } from '@/components/page-hero'
import { MarketMap } from '@/components/market-map'
import { ContentSections } from '@/components/content-sections'
import { FaqList } from '@/components/faq-list'
import { SourceList } from '@/components/source-list'
import { SectionHeading } from '@/components/section-heading'
import { CtaBand } from '@/components/cta-band'

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return marketSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const market = getMarket(slug)
  if (!market) return {}
  return buildMetadata({
    title: market.metaTitle,
    description: market.metaDescription,
    path: `/regional-markets/${market.slug}`,
    keywords: market.keywords,
    image: market.image,
    imageAlt: market.imageAlt,
  })
}

const updatedLabel = new Date(`${marketsUpdated}T00:00:00.000Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export default async function MarketPage({ params }: PageProps) {
  const { slug } = await params
  const market = getMarket(slug)
  if (!market) notFound()

  const related = market.related
    .map((relatedSlug) => getMarket(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <>
      <PageHero
        eyebrow={`Regional market · ${market.eyebrow}`}
        title={`${market.name} Energy Market`}
        description={market.summary}
        image={market.image}
        imageAlt={market.imageAlt}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Regional Markets', href: '/regional-markets' },
          { name: market.name, href: `/regional-markets/${market.slug}` },
        ]}
      />

      <section className="bg-background py-14 sm:py-20">
        <div className="container-editorial">
          <div className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-border py-3 text-xs text-muted-foreground">
            <span className="eyebrow text-gold-ink">Market profile</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Reference information reviewed {updatedLabel}</span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>Compiled from public sources · independent and non-partisan</span>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <div className="prose-editorial">
                {market.intro.map((paragraph, index) => (
                  <p
                    key={index}
                    className={index === 0 ? 'text-lg text-foreground sm:text-xl sm:leading-relaxed' : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-12">
                <ContentSections sections={market.sections} />
              </div>

              <section className="mt-14" aria-labelledby="key-locations-heading">
                <p className="eyebrow text-gold-ink">On the map</p>
                <h2 id="key-locations-heading" className="display-md mt-3 text-foreground">
                  Key energy locations
                </h2>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {market.hubs.map((hub) => (
                    <div key={hub.name} className="border-t border-border pt-5">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                        <div>
                          <h3 className="font-display text-base font-bold tracking-tight text-foreground">{hub.name}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{hub.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-14 border-l-2 border-gold bg-muted/60 px-6 py-6" aria-labelledby="outlook-heading">
                <p className="eyebrow text-gold-ink">Outlook</p>
                <h2 id="outlook-heading" className="display-md mt-3 text-foreground">
                  What shapes the market ahead
                </h2>
                <div className="prose-editorial mt-4">
                  {market.outlook.map((paragraph, index) => (
                    <p key={index} className="text-[0.98rem]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>

              <div className="mt-14">
                <FaqList faqs={market.faqs} title={`${market.name} — questions and answers`} />
              </div>

              <div className="mt-12">
                <SourceList sources={market.sources} />
              </div>

              <div className="mt-12 border-t border-border pt-6">
                <Link
                  href="/regional-markets"
                  className="inline-flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold-ink"
                >
                  <span aria-hidden="true">←</span> All regional markets
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="border border-border bg-card p-5">
                  <p className="eyebrow mb-4 text-gold-ink">Map focus</p>
                  <MarketMap market={market} />
                </div>

                <div className="border border-border bg-card p-6">
                  <p className="eyebrow text-gold-ink">Market snapshot</p>
                  <dl className="mt-4 divide-y divide-border">
                    {market.facts.map((fact) => (
                      <div key={fact.label} className="grid grid-cols-[auto_1fr] gap-4 py-3 text-sm">
                        <dt className="text-muted-foreground">{fact.label}</dt>
                        <dd className="text-right font-medium leading-snug text-foreground">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="bg-navy p-7 text-background">
                  <p className="eyebrow text-gold">Regional dialogue</p>
                  <p className="mt-3 font-display text-xl font-bold leading-snug">
                    Questions about {market.shortName} or the wider Gulf market?
                  </p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex w-full items-center justify-center border border-gold px-6 py-3.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-navy"
                  >
                    Contact our team
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
          <div className="container-editorial">
            <SectionHeading eyebrow="Nearby markets" title="Continue across the region." />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <article key={item.slug} className="card-lift group border border-border bg-card hover:border-gold/70 hover:shadow-xl hover:shadow-navy/10">
                  <Link href={`/regional-markets/${item.slug}`} className="block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(min-width: 768px) 31vw, 100vw"
                        quality={76}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" aria-hidden="true" />
                      <span className="absolute bottom-4 left-4 font-display text-2xl font-bold text-background">
                        {item.name}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                      <span className="mt-5 inline-flex items-center gap-2 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-foreground/80">
                        View market profile
                        <ArrowUpRight
                          className="h-4 w-4 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            <p className="mt-8 text-xs text-muted-foreground">
              Explore all {regionalMarkets.length} Persian Gulf market profiles on the{' '}
              <Link href="/regional-markets" className="text-foreground underline decoration-gold underline-offset-4">
                Regional Markets
              </Link>{' '}
              overview page.
            </p>
          </div>
        </section>
      )}

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(market.faqs)) }}
      />
    </>
  )
}
