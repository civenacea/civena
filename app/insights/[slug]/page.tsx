import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { articleJsonLd, buildMetadata, faqJsonLd } from '@/lib/seo'
import {
  articlePath,
  articles,
  formatArticleDate,
  getArticle,
  getReadingTime,
  getRelatedArticles,
} from '@/lib/content/articles'
import { PageHero } from '@/components/page-hero'
import { ReadingProgress } from '@/components/reading-progress'
import { ContentSections } from '@/components/content-sections'
import { FaqList } from '@/components/faq-list'
import { SourceList } from '@/components/source-list'
import { ArticleCard } from '@/components/article-card'
import { SectionHeading } from '@/components/section-heading'
import { LogoMark } from '@/components/brand/logo'
import { CtaBand } from '@/components/cta-band'
import { slugifyHeading } from '@/lib/utils'

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  return buildMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: articlePath(article.slug),
    keywords: article.keywords,
    image: article.image,
    imageAlt: article.imageAlt,
    type: 'article',
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: article.authors,
  })
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  const readingTime = getReadingTime(article)
  const related = getRelatedArticles(article, 3)
  const sectionsWithIds = article.sections.map((section) => ({
    ...section,
    id: section.id ?? slugifyHeading(section.heading),
  }))

  return (
    <>
      <ReadingProgress />
      <PageHero
        size="compact"
        eyebrow={article.category}
        title={article.title}
        image={article.image}
        imageAlt={article.imageAlt}
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Insights', href: '/insights' },
          { name: article.title, href: articlePath(article.slug) },
        ]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-background/65">
          <time dateTime={article.publishedAt}>Published {formatArticleDate(article.publishedAt)}</time>
          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
          <time dateTime={article.updatedAt}>Updated {formatArticleDate(article.updatedAt)}</time>
          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
          <span>{readingTime} min read</span>
          <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
          <span>{article.authors.join(', ')}</span>
        </div>
      </PageHero>

      <section className="bg-background py-14 sm:py-20">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-14">
          <article className="lg:col-span-8">
            <div className="prose-editorial">
              {article.intro.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? 'text-lg leading-relaxed text-foreground sm:text-[1.25rem] sm:leading-[1.65]' : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="mt-10 border-l-2 border-gold bg-muted/60 px-6 py-6" aria-labelledby="key-takeaways">
              <p id="key-takeaways" className="eyebrow text-gold-ink">
                Key takeaways
              </p>
              <ul className="mt-4 space-y-3">
                {article.keyTakeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-3.5 text-[0.95rem] leading-relaxed text-foreground/85">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="mt-14">
              <ContentSections sections={sectionsWithIds} />
            </div>

            {article.faqs && article.faqs.length > 0 && (
              <div className="mt-14">
                <FaqList faqs={article.faqs} />
              </div>
            )}

            <div id="references" className="mt-12 scroll-mt-28 border-t border-border pt-8">
              <SourceList sources={article.references} title="References & further reading" />
            </div>

            <div className="mt-10 border border-border bg-muted/40 px-6 py-5">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {article.disclaimer ??
                  'This article is provided for general education and information only. It does not constitute trading, investment, legal or tax advice, and it is not a commercial offer. Industry data changes frequently — consult primary sources for current figures before making decisions.'}
              </p>
            </div>

            <div className="mt-10 flex items-start gap-4 border-t border-border pt-8">
              <LogoMark tone="dark" className="h-11 w-11 shrink-0" />
              <div>
                <p className="font-display text-base font-bold text-foreground">CIVENA ENERGY Editorial</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Industry analysis compiled from public sources by the CIVENA ENERGY editorial team. Learn more{' '}
                  <Link href="/about" className="text-foreground underline decoration-gold underline-offset-4">
                    about our approach
                  </Link>
                  .
                </p>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <nav aria-label="On this page" className="border border-border bg-card p-6">
                <p className="eyebrow text-gold-ink">On this page</p>
                <ul className="mt-4 space-y-3 border-l border-border">
                  {sectionsWithIds.map((section) => (
                    <li key={section.id} className="-ml-px border-l-2 border-transparent pl-4 transition-colors hover:border-gold">
                      <a
                        href={`#${section.id}`}
                        className="text-sm leading-snug text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  <li className="-ml-px border-l-2 border-transparent pl-4">
                    <a
                      href="#references"
                      className="text-sm leading-snug text-muted-foreground transition-colors hover:text-foreground"
                    >
                      References
                    </a>
                  </li>
                </ul>
              </nav>

              <div className="bg-navy p-7 text-background">
                <p className="eyebrow text-gold">Continue the conversation</p>
                <p className="mt-3 font-display text-xl font-bold leading-snug">
                  Have a question about this topic?
                </p>
                <p className="mt-3 text-sm leading-relaxed text-background/65">
                  Our editorial team welcomes corrections, context and thoughtful questions from industry readers.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-gold px-6 py-3.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-navy"
                >
                  Contact us
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="border border-border p-6">
                <p className="eyebrow text-gold-ink">Filed under</p>
                <Link
                  href={`/insights?category=${encodeURIComponent(article.category)}`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-gold-ink"
                >
                  {article.category}
                  <ArrowUpRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
          <div className="container-editorial">
            <SectionHeading
              eyebrow="Keep reading"
              title="Related insights"
              action={
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-gold-ink"
                >
                  <span className="link-underline pb-1">All insights</span>
                  <ArrowUpRight className="h-4 w-4 text-gold-ink" aria-hidden="true" />
                </Link>
              }
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: article.title,
              description: article.metaDescription,
              path: articlePath(article.slug),
              image: article.image,
              publishedAt: article.publishedAt,
              updatedAt: article.updatedAt,
              section: article.category,
              keywords: article.keywords,
              author: article.authors[0],
            }),
          ),
        }}
      />
      {article.faqs && article.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(article.faqs)) }}
        />
      )}
    </>
  )
}
