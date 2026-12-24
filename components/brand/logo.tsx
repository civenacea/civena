import Link from 'next/link'
import { cn } from '@/lib/utils'

type LogoProps = {
  variant?: 'light' | 'dark'
  className?: string
  href?: string | null
  compact?: boolean
  markOnly?: boolean
}

export function LogoMark({ className, tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className={cn('h-10 w-10 shrink-0', className)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 2.5 39 12.25v19.5L22 41.5 5 31.75v-19.5L22 2.5Z"
        stroke={tone === 'light' ? '#F7F8F8' : '#071827'}
        strokeWidth="1.6"
      />
      <path d="M13.5 29.5 22 13l8.5 16.5" stroke="#C6A46A" strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M18.5 29.5 22 23l3.5 6.5" stroke="#C6A46A" strokeWidth="1.4" />
      <path d="M22 31.5v5.5" stroke={tone === 'light' ? '#F7F8F8' : '#071827'} strokeWidth="1.6" />
    </svg>
  )
}

export function Logo({ variant = 'light', className, href = '/', compact = false, markOnly = false }: LogoProps) {
  const content = (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark tone={variant} className={compact ? 'h-8 w-8' : 'h-10 w-10'} />
      {!markOnly && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display font-extrabold tracking-[-0.02em] uppercase',
              compact ? 'text-[1.05rem]' : 'text-[1.3rem]',
              variant === 'light' ? 'text-background' : 'text-navy',
            )}
          >
            Civena
          </span>
          <span
            className={cn(
              'font-sans font-semibold uppercase tracking-[0.42em]',
              compact ? 'mt-1 text-[0.5rem]' : 'mt-1.5 text-[0.58rem]',
              variant === 'light' ? 'text-gold' : 'text-gold-ink',
            )}
          >
            Energy
          </span>
        </span>
      )}
    </span>
  )

  if (!href) return content

  return (
    <Link href={href} aria-label="CIVENA ENERGY home" className="inline-flex items-center focus-visible:outline-none">
      {content}
    </Link>
  )
}
