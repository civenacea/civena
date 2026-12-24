import type { Metadata } from 'next'
import { Droplets, FileText, Gauge, ShieldCheck, Sun, Wind } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ArticleCard } from '@/components/article-card'
import { getArticle } from '@/lib/content/articles'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = buildMetadata({
  title: 'Sustainability & Environmental Responsibility | CIVENA ENERGY',
  description:
    'CIVENA ENERGY’s sustainability perspective: emissions and methane reduction, flaring, water stewardship, energy efficiency, cleaner energy investment and transparent reporting in oil and gas.',
  path: '/sustainability',
  keywords: [
    'energy sustainability',
    'oil and gas environmental responsibility',
    'methane emissions reduction',
    'gas flaring reduction',
    'energy transition',
    'cleaner energy investment',
  ],
  image: '/images/sustainability.webp',
  imageAlt: 'Solar panels in front of a coastal energy facility at sunset',
})

const pillars = [
  {
    icon: Wind,
    title: 'Emissions, methane & flaring',
    description:
      'Methane leak detection and repair, flare gas recovery and vapour controls are among the fastest routes to lower emissions intensity in oil and gas operations.',
  },
  {
    icon: Droplets,
    title: 'Water & waste stewardship',
    description:
      'Produced water treatment and reuse, responsible catalyst and residue management, and careful protection of soil and groundwater around facilities.',
  },
  {
    icon: Gauge,
    title: 'Energy efficiency & digitalisation',
    description:
      'Optimising furnaces, steam systems and compressors — supported by advanced process control and monitoring — reduces fuel use and emissions together.',
  },
  {
    icon: Sun,
    title: 'Cleaner energy investment',
    description:
      'Solar power, carbon capture, electrification and emerging hydrogen and ammonia projects are becoming real components of Gulf energy strategies.',
  },
  {
    icon: FileText,
    title: 'Transparency & reporting',
    description:
      'Credible disclosure — emissions inventories, incident reporting and third-party verification — is what allows stakeholders to judge progress.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety, people & communities',
    description:
      'Environmental performance is inseparable from process safety and the wellbeing of the people who live and work near energy facilities.',
  },
]

const furtherReadingSlugs = [
  'environmental-management-in-oil-and-gas',
  'the-role-of-petrochemicals-in-global-industry',
  'the-strategic-importance-of-the-persian-gulf-in-global-oil-markets',
]

export default function SustainabilityPage() {
  const furtherReading = furtherReadingSlugs
    .map((slug) => getArticle(slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))

  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="Responsible energy for a changing world."
        description="A balanced view of how the oil and gas industry reduces its environmental footprint while continuing to supply reliable, affordable energy."
        image="/images/sustainability.webp"
        imageAlt="Solar panels in front of a coastal energy facility at sunset"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Sustainability', href: '/sustainability' },
        ]}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our perspective" title="A balanced view of the energy transition." />
          </div>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="prose-editorial">
              <p className="text-lg text-foreground sm:text-xl sm:leading-relaxed">
                The energy transition is not a switch to be flipped. It is a long, capital-intensive transformation that must
                balance environmental responsibility with reliability and affordability for the billions of people who depend on
                energy every day.
              </p>
              <p>
                We believe the most useful contribution an energy brand can make is honest analysis. That means following the
                technologies and policies that genuinely reduce emissions — methane abatement, flaring recovery, efficiency,
                carbon capture, electrification and renewables — and being candid about their costs, timelines and limits.
              </p>
              <p>
                It also means treating environmental performance as measurable rather than rhetorical. Targets matter, but
                so do inventories, monitoring data and verification. Our aim is to explain the difference clearly.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-muted/50 py-20 sm:py-24">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Focus areas"
            title="Where environmental work matters most."
            description="Six priorities that define how the petroleum and gas industry manages its environmental footprint — and where progress can be measured."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={(index % 3) * 0.07} className="h-full">
                <div className="h-full border border-border bg-card p-7">
                  <pillar.icon className="h-6 w-6 text-gold-ink" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="The transition in context" title="What the Gulf’s dual agenda looks like." />
          </div>
          <Reveal className="lg:col-span-8" delay={0.08}>
            <div className="prose-editorial">
              <p>
                For the Persian Gulf, the sustainability agenda is specific and practical. Associated gas that was once flared
                is increasingly captured for power, industry or export. Refineries are being upgraded to produce low-sulphur
                fuels. Coastal industrial cities are investing in energy efficiency and water reuse.
              </p>
              <p>
                At the same time, Gulf states are building a new energy base: large-scale solar parks, nuclear generation, carbon
                capture projects and, in several countries, green hydrogen and ammonia initiatives aimed at future export
                markets. These projects are not alternatives to oil and gas today; they sit alongside it and prepare for a
                different market tomorrow.
              </p>
              <p>
                Petrochemicals illustrate the complexity. Plastics are essential to modern life, but their production and waste
                are a growing environmental concern. Circular economy approaches — recycling, reuse and lower-carbon feedstocks
                — will determine how the sector evolves. We cover these questions in our insights, including the role of
                petrochemicals in global industry and how environmental management is practised in oil and gas.
              </p>
            </div>

            <div className="mt-9 border border-border bg-card p-6">
              <p className="eyebrow text-gold-ink">A transparent note</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                CIVENA ENERGY is at an early stage of development. We do not currently publish corporate emissions targets or
                claim operational environmental performance, because we do not yet operate industrial assets. This page
                represents our educational perspective on sustainability in the energy industry — it is not a corporate
                sustainability report.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {furtherReading.length > 0 && (
        <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
          <div className="container-editorial">
            <SectionHeading eyebrow="Further reading" title="Sustainability in practice." />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {furtherReading.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
