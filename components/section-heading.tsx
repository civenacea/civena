import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
  action,
  className,
}: SectionHeadingProps) {
  const dark = tone === 'dark'

  return (
    <Reveal
      className={cn(
        'flex flex-col gap-6',
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-3xl', align === 'center' && 'flex flex-col items-center')}>
        {eyebrow && (
          <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center')}>
            <span className={cn('h-px w-8', dark ? 'bg-gold' : 'bg-gold-ink/70')} aria-hidden="true" />
            <p className={cn('eyebrow', dark ? 'text-gold' : 'text-gold-ink')}>{eyebrow}</p>
          </div>
        )}
        <h2 className={cn('display-lg mt-4', dark ? 'text-background' : 'text-foreground')}>{title}</h2>
        {description && (
          <p
            className={cn(
              'mt-5 text-base leading-relaxed sm:text-[1.0625rem]',
              dark ? 'text-background/70' : 'text-muted-foreground',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
