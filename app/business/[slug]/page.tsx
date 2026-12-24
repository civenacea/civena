import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { buildMetadata, faqJsonLd } from '@/lib/seo'
import { businessAreas, businessSlugs, getBusinessArea } from '@/lib/content/business'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ContentSections } from '@/components/content-sections'
import { FaqList } from '@/components/faq-list'
import { SourceList } from '@/components/source-list'
import { ArrowLink } from '@/components/arrow-link'
import { CtaBand } from '@/components/cta-band'

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return businessSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const area = getBusinessArea(slug)
  if (!area) return {}
  return buildMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    path: `/business/${area.slug}`,
    keywords: area.keywords,
    image: area.image,
    imageAlt: area.imageAlt,
  })
}

export default async function BusinessAreaPage({ params }: PageProps) {
  const { slug } = await params
  const area = getBusinessArea(slug)
  if (!area) notFound()

  const related = area.related
    .map((relatedSlug) => getBusinessArea(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <>
      <PageHero
        eyebrow={`Business area · ${String(businessAreas.findIndex((item) => item.slug === area.slug) + 1).padStart(2, '0')}`}
        title={area.title}
        description={area.tagline}
        image={area.image}
        imageAlt={area.imageAlt}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Business', href: '/business' },
          { name: area.title, href: `/business/${area.slug}` },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="prose-editorial">
              {area.overview.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'text-lg text-foreground sm:text-xl sm:leading-relaxed' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {area.highlights.map((highlight, index) => (
                <Reveal key={highlight.title} delay={index * 0.07}>
                  <div className="h-full border-t-2 border-gold bg-card p-5">
                    <p className="font-sans text-[0.62rem] font-semibold tracking-[0.22em] text-gold-ink">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h2 className="mt-3 font-display text-base font-bold leading-snug tracking-tight text-foreground">
                      {highlight.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{highlight.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-16">
              <ContentSections sections={area.sections} />
            </div>

            <aside className="mt-14 border-l-2 border-gold bg-muted/60 px-6 py-5">
              <p className="eyebrow text-gold-ink">Our perspective</p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{area.perspective}</p>
            </aside>

            <div className="mt-14">
              <FaqList faqs={area.faqs} title={`${area.cardTitle ?? area.title} — questions and answers`} />
            </div>

            <div className="mt-14 border-t border-border pt-6">
              <Link
                href="/business"
                className="inline-flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold-ink"
              >
                <span aria-hidden="true">←</span> All business areas
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="bg-navy p-7 text-background">
                <p className="eyebrow text-gold">At a glance</p>
                <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight">{area.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-background/65">{area.excerpt}</p>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex w-full items-center justify-center border border-gold px-6 py-3.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-navy"
                >
                  Discuss an inquiry
                </Link>
              </div>

              {related.length > 0 && (
                <div className="border border-border bg-card p-6">
                  <p className="eyebrow text-gold-ink">Related areas</p>
                  <ul className="mt-4 divide-y divide-border">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/business/${item.slug}`}
                          className="group flex items-center justify-between gap-3 py-3 text-sm font-medium text-foreground transition-colors hover:text-gold-ink"
                        >
                          {item.title}
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border border-border bg-card p-6">
                <SourceList sources={area.sources} />
              </div>

              <div className="border border-border p-6">
                <p className="eyebrow text-gold-ink">Go deeper</p>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Explore our explainer articles on refining, products and the forces moving world energy.
                </p>
                <ArrowLink href="/insights" className="mt-4">
                  Read insights
                </ArrowLink>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(area.faqs)) }}
      />
    </>
  )
}
