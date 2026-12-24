import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Globe2, ShieldCheck, BookOpenCheck } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import { marketsUpdated, regionalMarkets } from '@/lib/content/markets'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = buildMetadata({
  title: 'Persian Gulf Regional Energy Markets | CIVENA ENERGY',
  description:
    'Explore Persian Gulf energy markets: Iran, Iraq, Saudi Arabia, UAE, Kuwait, Qatar, Bahrain and Oman — oil and gas sectors, refining, LNG, export infrastructure and market profiles.',
  path: '/regional-markets',
  keywords: [
    'Persian Gulf energy markets',
    'Middle East oil and gas',
    'Iran oil industry',
    'Saudi Arabia oil industry',
    'UAE oil and gas industry',
    'Qatar LNG',
    'regional energy markets',
  ],
  image: '/images/persian-gulf-aerial.webp',
  imageAlt: 'Aerial view of the Persian Gulf coastline at golden hour',
})

const principles = [
  {
    icon: Globe2,
    title: 'Regional depth',
    description:
      'Each profile connects geology and resources to the terminals, pipelines and ports that carry energy to global markets.',
  },
  {
    icon: ShieldCheck,
    title: 'Independent and non-partisan',
    description:
      'Profiles are compiled from public sources. CIVENA ENERGY is not affiliated with, or endorsed by, any government or national oil company.',
  },
  {
    icon: BookOpenCheck,
    title: 'Sources you can check',
    description:
      'We link to primary references such as the U.S. Energy Information Administration, the IEA, OPEC and national energy companies.',
  },
]

const updatedLabel = new Date(`${marketsUpdated}T00:00:00.000Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function RegionalMarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Regional markets"
        title="The Persian Gulf energy landscape."
        description="Eight market profiles covering the economies that shape global oil, gas, refining and petrochemical trade — from the Strait of Hormuz to the Gulf of Oman."
        image="/images/persian-gulf-aerial.webp"
        imageAlt="Aerial view of the Persian Gulf coastline at golden hour"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Regional Markets', href: '/regional-markets' },
        ]}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Market coverage"
            title="Eight markets, one connected basin."
            description={`Reference profiles compiled from public sources and reviewed as of ${updatedLabel}. Select a market for its resource base, infrastructure, key hubs and outlook.`}
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {regionalMarkets.map((market, index) => (
              <Reveal key={market.slug} delay={(index % 4) * 0.07} className="h-full">
                <article className="card-lift group h-full border border-border bg-card hover:border-gold/70 hover:shadow-xl hover:shadow-navy/10">
                  <Link href={`/regional-markets/${market.slug}`} className="flex h-full flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                      <Image
                        src={market.image}
                        alt={market.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                        quality={76}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-4 top-4 bg-navy/85 px-2.5 py-1 font-sans text-[0.62rem] font-semibold tracking-[0.22em] text-gold backdrop-blur-sm">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="absolute bottom-4 left-4 right-4 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-background/75">
                        {market.eyebrow}
                      </p>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-display text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-gold-ink">
                        {market.name}
                      </h2>
                      <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-muted-foreground">{market.summary}</p>
                      <div className="mt-auto flex items-center justify-between border-t border-border pt-5">
                        <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-foreground/70">
                          Market profile
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/50 py-16 sm:py-20">
        <div className="container-editorial">
          <SectionHeading eyebrow="How to read these profiles" title="Context first. Claims verified." />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {principles.map((item) => (
              <Reveal key={item.title}>
                <div className="border-t border-border pt-6">
                  <item.icon className="h-5 w-5 text-gold-ink" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground/80">
            Reference information is compiled for general education and may not reflect the latest developments. Production,
            reserves, exports and prices change continuously; consult primary sources for current data before making any
            commercial or policy decision.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
