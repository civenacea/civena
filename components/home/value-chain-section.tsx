import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { ArrowLink } from '@/components/arrow-link'

const stages = [
  {
    title: 'Crude Oil Markets',
    description:
      'Begin with the barrel: grades, assays and the benchmarks that set value across the Persian Gulf and beyond.',
    links: [{ href: '/business/crude-oil', label: 'Crude oil markets' }],
  },
  {
    title: 'Refining Fundamentals',
    description: 'Desalt, distil and separate crude into fractions that become fuels, feedstocks and specialities.',
    links: [{ href: '/business/oil-refining', label: 'Oil refining' }],
  },
  {
    title: 'Distillation',
    description: 'The first two cuts: separating light products from heavy residue under atmospheric and reduced pressure.',
    links: [{ href: '/insights/atmospheric-and-vacuum-distillation-explained', label: 'Read the explainer' }],
  },
  {
    title: 'Conversion Units',
    description: 'Cracking and hydrocracking turn heavy, low-value streams into cleaner fuels and light olefin feedstocks.',
    links: [
      { href: '/insights/fluid-catalytic-cracking-technology', label: 'FCC technology' },
      { href: '/insights/hydrocracking-in-modern-refineries', label: 'Hydrocracking' },
    ],
  },
  {
    title: 'Product Specifications',
    description: 'Octane, cetane, sulphur and cold flow — the standards every fuel must meet before it reaches the market.',
    links: [{ href: '/business/petroleum-products', label: 'Petroleum products' }],
  },
  {
    title: 'Petrochemicals',
    description: 'Ethane and naphtha become ethylene, polymers and the materials of modern manufacturing.',
    links: [{ href: '/business/petrochemicals', label: 'Petrochemicals' }],
  },
  {
    title: 'Storage & Logistics',
    description: 'Terminals, tank farms, pipelines and tankers carry value from the refinery gate to demand centres.',
    links: [{ href: '/business/energy-logistics', label: 'Energy logistics' }],
  },
]

export function ValueChainSection() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Refining knowledge"
          title="From crude oil to refined value."
          description="Refining is where geology becomes everyday life. Follow the chain from crude grade to finished product — each stage adds capability, capital and commercial value."
          action={<ArrowLink href="/business/oil-refining">Explore refining</ArrowLink>}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden bg-navy">
                  <Image
                    src="/images/refining-distillation.webp"
                    alt="Tall refinery distillation columns against a deep blue evening sky"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    quality={80}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <p className="eyebrow text-gold">From molecule to market</p>
                    <p className="mt-3 max-w-sm font-display text-xl font-bold leading-snug text-background sm:text-2xl">
                      Every stage of the chain exists to turn a raw resource into dependable, higher-value energy.
                    </p>
                  </div>
                </div>
                <div className="absolute -right-4 -top-4 -z-0 hidden h-32 w-32 border border-gold/45 lg:block" aria-hidden="true" />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="border-t border-border">
              {stages.map((stage, index) => (
                <Reveal key={stage.title} delay={Math.min(index * 0.04, 0.2)}>
                  <li className="group grid grid-cols-[auto_1fr] gap-5 border-b border-border py-6 transition-colors hover:bg-muted/40 sm:gap-8 sm:py-7">
                    <span className="pt-1 font-display text-sm font-bold tracking-[0.16em] text-gold-ink">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="pr-2 sm:pr-6">
                      <h3 className="font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">
                        {stage.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                        {stage.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        {stage.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="group/link inline-flex items-center gap-1.5 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-foreground/75 transition-colors hover:text-gold-ink"
                          >
                            <span className="link-underline pb-0.5">{link.label}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
