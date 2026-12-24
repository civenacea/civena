import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { mainNav, siteConfig } from '@/lib/site'
import { businessAreas } from '@/lib/content/business'
import { regionalMarkets } from '@/lib/content/markets'

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy text-background">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent" aria-hidden="true" />
      <div className="container-editorial relative pb-10 pt-20">
        <div className="grid gap-12 border-b border-background/10 pb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-7 max-w-sm text-sm leading-relaxed text-background/65">
              An internationally oriented energy brand exploring petroleum markets, refining knowledge, infrastructure and
              regional market intelligence across the Persian Gulf and global energy markets.
            </p>
            <div className="mt-8 border-l border-gold/50 pl-4">
              <p className="eyebrow text-gold">Leadership</p>
              <p className="mt-2 font-display text-base font-semibold text-background">{siteConfig.ceo.name}</p>
              <p className="text-sm text-background/60">{siteConfig.ceo.role}</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-5 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-background/70 transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-background/70 transition-colors hover:text-gold">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold">Business areas</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {businessAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/business/${area.slug}`}
                    className="text-sm text-background/70 transition-colors hover:text-gold"
                  >
                    {area.cardTitle ?? area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold">Regional markets</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {regionalMarkets.map((market) => (
                <li key={market.slug}>
                  <Link
                    href={`/regional-markets/${market.slug}`}
                    className="text-sm text-background/70 transition-colors hover:text-gold"
                  >
                    {market.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-b border-background/10 py-8">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 font-display text-xl font-bold text-background transition-colors hover:text-gold sm:text-2xl"
          >
            {siteConfig.email}
            <ArrowUpRight
              className="h-5 w-5 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <p className="mt-3 max-w-3xl text-xs leading-relaxed text-background/45">
            CIVENA ENERGY is an independent energy brand in development. The information on this website is provided for
            general educational and informational purposes only and does not constitute an offer, solicitation, investment,
            legal or tax advice, or a commitment to supply, purchase or trade any product or service. Market and industry
            information is compiled from public sources and should be verified against primary data. CIVENA ENERGY is not
            affiliated with, or endorsed by, any government, national oil company or other energy company.
          </p>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-background/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-gold">
              Terms of Use
            </Link>
            <span className="hidden sm:inline text-background/35">www.civena.ir</span>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden border-t border-background/5 pt-2"
      >
        <p className="translate-y-[18%] text-center font-display text-[clamp(4rem,17vw,15rem)] font-extrabold leading-none tracking-[-0.05em] text-background/[0.045]">
          CIVENA
        </p>
      </div>
    </footer>
  )
}
