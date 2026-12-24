import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type ArrowLinkProps = {
  href: string
  children: React.ReactNode
  tone?: 'light' | 'dark' | 'gold'
  className?: string
}

export function ArrowLink({ href, children, tone = 'dark', className }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] transition-colors',
        tone === 'light' && 'text-background hover:text-gold',
        tone === 'dark' && 'text-foreground hover:text-gold-ink',
        tone === 'gold' && 'text-gold hover:text-gold-soft',
        className,
      )}
    >
      <span className="link-underline pb-1">{children}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  )
}
