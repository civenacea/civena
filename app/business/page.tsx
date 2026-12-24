import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { businessAreas } from '@/lib/content/business'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ArrowLink } from '@/components/arrow-link'
import { CtaBand } from '@/components/cta-band'
import { cn } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Business Areas & Energy Capabilities | CIVENA ENERGY',
  description:
    'Explore CIVENA ENERGY business areas: crude oil markets, oil refining, petroleum products, petrochemicals, oil and gas infrastructure, energy logistics, international energy trade and market intelligence.',
  path: '/business',
  keywords: [
    'energy business areas',
    'international energy company',
    'oil and gas industry insights',
    'crude oil markets',
    'oil refining industry',
    'petrochemical industry',
    'energy logistics',
    'energy market intelligence',
  ],
  image: '/images/oil-gas-infrastructure.webp',
  imageAlt: 'Large petroleum pipelines crossing a desert landscape at golden hour',
})

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our business"
        title="Energy expertise across the value chain."
        description="Eight connected disciplines that follow the hydrocarbon molecule from crude oil and refining to products, materials, infrastructure, trade and market intelligence."
        image="/images/oil-gas-infrastructure.webp"
        imageAlt="Large petroleum pipelines crossing a desert landscape at golden hour"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Business', href: '/business' },
        ]}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Business areas"
            title="Eight connected disciplines."
            description="Each area is presented as an educational industry resource. Together they describe the value chain CIVENA ENERGY examines — and the areas in which the brand intends to develop expertise and future services."
          />

          <div className="mt-16">
            {businessAreas.map((area, index) => (
              <Reveal key={area.slug}>
                <article className="grid items-center gap-8 border-t border-border py-10 lg:grid-cols-12 lg:gap-12 lg:py-12">
                  <div className={cn('lg:col-span-5', index % 2 === 1 && 'lg:order-2')}>
                    <Link
                      href={`/business/${area.slug}`}
                      className="group relative block aspect-[4/3] overflow-hidden bg-navy"
                      aria-label={`Explore ${area.title}`}
                    >
                      <Image
                        src={area.image}
                        alt={area.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        quality={78}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-navy/65 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-5 top-5 bg-navy/85 px-3 py-1.5 font-sans text-[0.62rem] font-semibold tracking-[0.22em] text-gold backdrop-blur-sm">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </Link>
                  </div>

                  <div className={cn('lg:col-span-7', index % 2 === 1 && 'lg:order-1')}>
                    <p className="eyebrow text-gold-ink">{area.tagline}</p>
                    <h2 className="display-md mt-3">
                      <Link href={`/business/${area.slug}`} className="text-foreground transition-colors hover:text-gold-ink">
                        {area.title}
                      </Link>
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{area.excerpt}</p>

                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
                      {area.highlights.map((highlight) => (
                        <li key={highlight.title} className="inline-flex items-center gap-2 text-sm text-foreground/80">
                          <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
                          {highlight.title}
                        </li>
                      ))}
                    </ul>

                    <ArrowLink href={`/business/${area.slug}`} className="mt-7">
                      Explore {area.cardTitle ?? area.title}
                    </ArrowLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
