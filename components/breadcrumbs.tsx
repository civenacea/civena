import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { breadcrumbJsonLd } from '@/lib/seo'
import { cn } from '@/lib/utils'

type BreadcrumbsProps = {
  items: { name: string; href: string }[]
  tone?: 'light' | 'dark'
  className?: string
}

export function Breadcrumbs({ items, tone = 'light', className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex flex-wrap items-center gap-2 text-xs', className)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(items)) }}
      />
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <span key={item.href} className="inline-flex items-center gap-2">
            {isLast ? (
              <span
                aria-current="page"
                className={tone === 'light' ? 'font-medium text-gold' : 'font-medium text-gold-ink'}
              >
                {item.name}
              </span>
            ) : (
              <Link
                href={item.href}
                className={cn(
                  'transition-colors',
                  tone === 'light' ? 'text-background/60 hover:text-background' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.name}
              </Link>
            )}
            {!isLast && (
              <ChevronRight
                className={cn('h-3 w-3', tone === 'light' ? 'text-background/30' : 'text-muted-foreground/50')}
                aria-hidden="true"
              />
            )}
          </span>
        )
      })}
    </nav>
  )
}
