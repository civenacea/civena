import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { ArrowLink } from '@/components/arrow-link'
import { businessAreas } from '@/lib/content/business'

export function BusinessGrid() {
  return (
    <section className="border-t border-border bg-muted/50 py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="What we do"
          title="Business areas"
          description="A connected view across the energy value chain — from the first barrel of crude to the refined products, materials and logistics that reach global markets."
          action={<ArrowLink href="/business">All business areas</ArrowLink>}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {businessAreas.map((area, index) => (
            <Reveal key={area.slug} delay={(index % 4) * 0.07} className="h-full">
              <article className="card-lift group h-full border border-border bg-card hover:border-gold/70 hover:shadow-xl hover:shadow-navy/10">
                <Link href={`/business/${area.slug}`} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                    <Image
                      src={area.image}
                      alt={area.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 100vw"
                      quality={76}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" aria-hidden="true" />
                    <span className="absolute left-4 top-4 bg-navy/85 px-2.5 py-1 font-sans text-[0.62rem] font-semibold tracking-[0.22em] text-gold backdrop-blur-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-gold-ink">
                      {area.cardTitle ?? area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.tagline}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-foreground/70">
                        Learn More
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
  )
}
