import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Article } from '@/lib/content/types'
import { articlePath, formatArticleDate, getReadingTime } from '@/lib/content/articles'
import { cn } from '@/lib/utils'

export function ArticleCard({ article, className }: { article: Article; className?: string }) {
  return (
    <article className={cn('card-lift group h-full border border-border bg-card hover:border-gold/70 hover:shadow-xl hover:shadow-navy/10', className)}>
      <Link href={articlePath(article.slug)} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-navy">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
            quality={76}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute left-4 top-4 bg-navy/85 px-2.5 py-1 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-sm">
            {article.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <time dateTime={article.publishedAt}>{formatArticleDate(article.publishedAt)}</time>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
            <span>{getReadingTime(article)} min read</span>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-gold-ink">
            {article.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{article.metaDescription}</p>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
            <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-foreground/70">
              Read article
            </span>
            <ArrowUpRight
              className="h-4 w-4 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </article>
  )
}
