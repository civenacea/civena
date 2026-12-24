import { ExternalLink } from 'lucide-react'
import type { SourceReference } from '@/lib/content/types'
import { cn } from '@/lib/utils'

type SourceListProps = {
  sources: SourceReference[]
  title?: string
  tone?: 'light' | 'dark'
  className?: string
}

export function SourceList({ sources, title = 'Reference sources', tone = 'light', className }: SourceListProps) {
  if (sources.length === 0) return null
  const dark = tone === 'dark'

  return (
    <div className={cn(className)}>
      <p className={cn('eyebrow', dark ? 'text-gold' : 'text-gold-ink')}>{title}</p>
      <ul className="mt-4 space-y-3">
        {sources.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group inline-flex items-start gap-2 text-sm leading-relaxed transition-colors',
                dark ? 'text-background/70 hover:text-gold' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span className="underline decoration-border underline-offset-4 transition-colors group-hover:decoration-gold">
                {source.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className={cn('mt-4 text-xs leading-relaxed', dark ? 'text-background/40' : 'text-muted-foreground/80')}>
        External links open in a new tab. CIVENA ENERGY is not responsible for the content or availability of third-party
        websites.
      </p>
    </div>
  )
}
