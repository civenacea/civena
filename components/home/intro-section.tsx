import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { ArrowLink } from '@/components/arrow-link'

const pillars = [
  {
    title: 'Business areas',
    description: 'Eight disciplines across the energy value chain.',
    href: '/business',
  },
  {
    title: 'Regional markets',
    description: 'Market profiles for eight Persian Gulf economies.',
    href: '/regional-markets',
  },
  {
    title: 'Insights & analysis',
    description: 'Clear explainers on crude, refining and trade.',
    href: '/insights',
  },
  {
    title: 'Sustainability',
    description: 'A responsible lens on the energy transition.',
    href: '/sustainability',
  },
]

export function IntroSection() {
  return (
    <section id="intro" className="bg-background py-24 sm:py-32">
      <div className="container-editorial grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -bottom-5 -left-5 right-10 top-10 border border-gold/45" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden bg-navy">
              <Image
                src="/images/refinery-night.webp"
                alt="Illuminated refinery towers and pipe racks at night"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                quality={80}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute bottom-6 right-0 z-10 max-w-[230px] bg-navy p-5 text-background shadow-2xl shadow-navy/30 sm:-right-4 sm:bottom-10">
              <p className="eyebrow text-gold">Our lens</p>
              <p className="mt-2 font-display text-base font-semibold leading-snug">
                From wellhead to refined molecule — and the markets in between.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            eyebrow="Who we are"
            title="The energy landscape, connected."
            description="CIVENA ENERGY is an independent, internationally oriented energy brand. We examine global energy through connected lenses — crude and refined products, infrastructure and logistics, and the forces that move markets."
          />
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Through clear research, disciplined editorial standards and regional expertise, we help readers and partners make
              sense of a complex industry: from the Persian Gulf, its export routes and refining hubs, to the demand centres and
              decisions that shape the world’s energy future.
            </p>

            <div className="mt-10 grid gap-x-8 gap-y-0 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <Link
                  key={pillar.href}
                  href={pillar.href}
                  className="group flex items-start justify-between gap-4 border-t border-border py-5 transition-colors hover:border-gold"
                >
                  <span>
                    <span className="block font-display text-base font-bold text-foreground transition-colors group-hover:text-gold-ink">
                      {pillar.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{pillar.description}</span>
                  </span>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-gold-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            <ArrowLink href="/about" className="mt-9">
              Discover our story
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
