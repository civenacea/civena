import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { ArrowLink } from '@/components/arrow-link'
import { formatArticleDate, getFeaturedArticles, getReadingTime, articlePath } from '@/lib/content/articles'

export function InsightsSection() {
  const [lead, ...rest] = getFeaturedArticles(3)

  return (
    <section className="border-t border-border bg-background py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Market intelligence"
          title="Insights & analysis."
          description="Clear, well-sourced explainers on the forces moving energy markets — written for professionals who value precision over noise."
          action={<ArrowLink href="/insights">View all insights</ArrowLink>}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <article className="group">
              <Link href={articlePath(lead.slug)} className="block">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                  <Image
                    src={lead.image}
                    alt={lead.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    quality={80}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute left-5 top-5 bg-navy/85 px-3 py-1.5 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
                    {lead.category}
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <time dateTime={lead.publishedAt}>{formatArticleDate(lead.publishedAt)}</time>
                  <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                  <span>{getReadingTime(lead)} min read</span>
                </div>
                <h3 className="display-md mt-3 max-w-2xl transition-colors group-hover:text-gold-ink">{lead.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {lead.metaDescription}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-foreground">
                  <span className="link-underline pb-1">Read article</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </article>
          </Reveal>

          <div className="lg:col-span-5">
            <div className="border-t border-border">
              {rest.map((article, index) => (
                <Reveal key={article.slug} delay={0.1 + index * 0.08}>
                  <article className="group border-b border-border py-7 first:pt-7">
                    <Link href={articlePath(article.slug)} className="block">
                      <div className="flex items-center justify-between gap-4">
                        <span className="eyebrow text-gold-ink">{article.category}</span>
                        <span className="font-display text-xs font-bold tracking-[0.16em] text-muted-foreground/60">
                          {String(index + 2).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-gold-ink sm:text-2xl">
                        {article.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{article.metaDescription}</p>
                      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-3">
                          <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
                          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                          <span>{getReadingTime(article)} min read</span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </Link>
                  </article>
                </Reveal>
              ))}

              <Reveal delay={0.25} className="mt-8 bg-muted p-7">
                <p className="eyebrow text-gold-ink">Editorial standard</p>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                  Analysis you can trace — sourced, dated and clearly labelled.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  We separate industry education from commercial claims, avoid invented figures and point readers to primary
                  data whenever current numbers matter.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
