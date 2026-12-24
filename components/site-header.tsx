'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { mainNav } from '@/lib/site'
import { businessAreas } from '@/lib/content/business'
import { regionalMarkets } from '@/lib/content/markets'
import { cn } from '@/lib/utils'

type DropdownKey = 'business' | 'markets' | null

const dropdowns: Record<'business' | 'markets', { label: string; href: string; items: { href: string; title: string; meta: string }[] }> = {
  business: {
    label: 'Business',
    href: '/business',
    items: businessAreas.map((area) => ({
      href: `/business/${area.slug}`,
      title: area.cardTitle ?? area.title,
      meta: area.tagline,
    })),
  },
  markets: {
    label: 'Regional Markets',
    href: '/regional-markets',
    items: regionalMarkets.map((market) => ({
      href: `/regional-markets/${market.slug}`,
      title: market.name,
      meta: market.eyebrow,
    })),
  },
}

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null)
  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setMobileOpen(false)
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const solid = scrolled || mobileOpen || openDropdown !== null

  return (
    <>
      <header
        className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid
          ? 'border-b border-background/10 bg-navy/95 backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-navy/80 via-navy/35 to-transparent',
      )}
    >
      <div className="container-editorial flex h-20 items-center justify-between gap-4">
        <Logo variant="light" compact />

        <nav ref={navRef} aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => {
            if (item.label === 'Business' || item.label === 'Regional Markets') {
              const key = item.label === 'Business' ? 'business' : 'markets'
              const dropdown = dropdowns[key]
              const expanded = openDropdown === key
              return (
                <div key={item.href} className="relative">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown(expanded ? null : key)}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors',
                      isActive(item.href) ? 'text-gold' : 'text-background/80 hover:text-background',
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn('h-3.5 w-3.5 transition-transform duration-300', expanded && 'rotate-180')}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    className={cn(
                      'absolute left-0 top-full w-[38rem] max-w-[80vw] origin-top-left border border-background/10 bg-navy p-6 shadow-2xl shadow-navy/50 transition-all duration-300',
                      expanded ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
                    )}
                  >
                    <div className="mb-4 flex items-center justify-between border-b border-background/10 pb-4">
                      <span className="eyebrow text-gold">{dropdown.label}</span>
                      <Link
                        href={dropdown.href}
                        className="font-sans text-xs font-medium text-background/70 underline-offset-4 transition-colors hover:text-gold hover:underline"
                      >
                        View overview
                      </Link>
                    </div>
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                      {dropdown.items.map((entry) => (
                        <li key={entry.href}>
                          <Link
                            href={entry.href}
                            className="group block border-l border-transparent py-2 pl-3 transition-all hover:border-gold"
                            onClick={() => setOpenDropdown(null)}
                          >
                            <span className="block font-display text-sm font-semibold text-background group-hover:text-gold">
                              {entry.title}
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-background/55">{entry.meta}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors',
                  isActive(item.href) ? 'text-gold' : 'text-background/80 hover:text-background',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden border border-gold/70 px-5 py-2.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold transition-colors duration-300 hover:bg-gold hover:text-navy sm:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center border border-background/20 text-background transition-colors hover:border-gold hover:text-gold lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={cn(
          'fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto border-t border-background/10 bg-navy px-5 pb-16 pt-8 transition-all duration-300 lg:hidden',
          mobileOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0',
        )}
      >
        <nav aria-label="Mobile" className="mx-auto flex w-full max-w-xl flex-col">
          <Link
            href="/"
            className="border-b border-background/10 py-4 font-display text-2xl font-bold text-background"
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-background/10 py-4 font-display text-2xl font-bold text-background"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}

          <p className="eyebrow mt-8 text-gold">Business areas</p>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
            {businessAreas.map((area) => (
              <Link
                key={area.slug}
                href={`/business/${area.slug}`}
                className="text-sm leading-snug text-background/75 hover:text-gold"
                onClick={() => setMobileOpen(false)}
              >
                {area.cardTitle ?? area.title}
              </Link>
            ))}
          </div>

          <p className="eyebrow mt-8 text-gold">Regional markets</p>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
            {regionalMarkets.map((market) => (
              <Link
                key={market.slug}
                href={`/regional-markets/${market.slug}`}
                className="text-sm leading-snug text-background/75 hover:text-gold"
                onClick={() => setMobileOpen(false)}
              >
                {market.name}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            className="mt-10 inline-flex w-full items-center justify-center border border-gold bg-gold px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-navy"
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </div>
    </>
  )
}
