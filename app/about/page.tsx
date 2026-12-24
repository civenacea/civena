import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Compass, Globe2, Hourglass, Leaf, ShieldCheck } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { ArrowLink } from '@/components/arrow-link'
import { CtaBand } from '@/components/cta-band'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = buildMetadata({
  title: 'About CIVENA ENERGY | Our Story, Mission & Values',
  description:
    'Learn about CIVENA ENERGY — an independent, internationally oriented energy brand connecting Persian Gulf insight with global market perspective through research, clarity and integrity.',
  path: '/about',
  keywords: [
    'CIVENA ENERGY',
    'about CIVENA ENERGY',
    'international energy company',
    'energy brand',
    'Persian Gulf energy insight',
    'energy market research',
  ],
  image: '/images/refinery-night.webp',
  imageAlt: 'Illuminated refinery towers and pipe racks at night',
})

const values = [
  {
    icon: Compass,
    title: 'Clarity',
    description: 'We turn technical complexity into language that decision-makers can actually use.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description: 'We separate fact from opinion, label analysis clearly and never make claims we cannot support.',
  },
  {
    icon: Globe2,
    title: 'Regional depth',
    description: 'We take the Persian Gulf seriously — its geology, infrastructure, history and commercial logic.',
  },
  {
    icon: Hourglass,
    title: 'Long-term thinking',
    description: 'Energy is a cycle business. We favour durable insight over short-lived noise.',
  },
  {
    icon: Leaf,
    title: 'Responsible growth',
    description: 'We treat environmental and social impact as part of the energy equation, not an afterthought.',
  },
]

const focusAreas = [
  {
    title: 'Research & knowledge',
    description:
      'A growing library of explainers on crude oil, refining, petroleum products, petrochemicals and logistics — written to be technically accurate and easy to follow.',
    href: '/insights',
    cta: 'Explore insights',
  },
  {
    title: 'Regional intelligence',
    description:
      'Structured profiles of Persian Gulf markets, connecting resources and infrastructure to the trade flows and decisions that shape them.',
    href: '/regional-markets',
    cta: 'View regional markets',
  },
  {
    title: 'Responsible perspective',
    description:
      'A balanced view of the energy transition: emissions, flaring, water, efficiency and cleaner energy investment, without hype or greenwashing.',
    href: '/sustainability',
    cta: 'Our sustainability lens',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About CIVENA ENERGY"
        title="Energy beyond boundaries."
        description="An independent energy brand connecting Persian Gulf insight with global market perspective — built on research, technical literacy and editorial integrity."
        image="/images/refinery-night.webp"
        imageAlt="Illuminated refinery towers and pipe racks at night"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'About', href: '/about' },
        ]}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Who we are" title="Clarity for a complex energy world." />
          </div>
          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.08}>
            <div className="prose-editorial">
              <p className="text-lg text-foreground sm:text-xl sm:leading-relaxed">
                CIVENA ENERGY is an independent, internationally oriented energy brand built around a simple idea: energy
                markets are deeply connected, and understanding them requires a joined-up view.
              </p>
              <p>
                We bring together knowledge of crude oil and refined products, refining technology, infrastructure and
                logistics, and the commercial and regional dynamics that shape trade. Rather than treating these as separate
                subjects, we follow the molecule — from the reservoir and the export terminal to the refinery, the product
                specification and the market where value is realised.
              </p>
              <p>
                Our work is grounded in public data, technical rigour and clear editorial standards. As a brand in development,
                we are deliberate about what we claim and transparent about what we are building: an educational and analytical
                platform first, and a trusted point of reference for readers across the energy industry.
              </p>
            </div>
            <div className="mt-9 border-l-2 border-gold pl-5">
              <p className="font-display text-xl font-bold leading-snug tracking-tight text-foreground sm:text-2xl">
                Energy beyond boundaries means looking past the obvious — across disciplines, across markets and across
                conventional limits.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 text-background sm:py-28">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
        <div className="container-editorial relative">
          <SectionHeading
            tone="dark"
            eyebrow="What guides us"
            title="Principles that shape our work."
            description="Five commitments that guide how we research, write and engage with the energy industry."
          />
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.06}>
                <div className="border-t border-gold/40 pt-6">
                  <value.icon className="h-5 w-5 text-gold" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-background">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-background/60">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Our focus"
            title="Where insight creates value."
            description="Three connected areas define what CIVENA ENERGY publishes and the expertise it intends to grow."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {focusAreas.map((area, index) => (
              <Reveal key={area.title} delay={index * 0.08} className="h-full">
                <article className="card-lift flex h-full flex-col border border-border bg-card p-7 hover:border-gold/70 hover:shadow-xl hover:shadow-navy/10">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">{area.title}</h3>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-muted-foreground">{area.description}</p>
                  <ArrowLink href={area.href} className="mt-7">
                    {area.cta}
                  </ArrowLink>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/50 py-20 sm:py-28">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Building with intention"
              title="A brand in development — deliberate by design."
            />
          </div>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="prose-editorial">
              <p>
                CIVENA ENERGY is at an early stage. Our first priority is to build a body of high-quality, verifiable content:
                clear explanations of how energy markets and refining work, accurate regional profiles and a disciplined
                editorial process.
              </p>
              <p>
                As the brand develops, we will consider partnerships and commercial capabilities only where we can deliver real
                value and meet every applicable legal, compliance and regulatory requirement. Until then, our website is
                deliberately transparent: it describes the industry, the questions worth asking and the perspective we bring.
              </p>
            </div>

            <div className="mt-8 border border-border bg-card p-6">
              <p className="eyebrow text-gold-ink">What we are not — yet</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  'Not an upstream operator',
                  'Not a trading desk or broker',
                  'Not an investment adviser',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-5 bg-navy p-7 text-background sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow text-gold">Leadership</p>
                <p className="mt-2 font-display text-xl font-bold">{siteConfig.ceo.name}</p>
                <p className="text-sm text-background/60">{siteConfig.ceo.role}</p>
              </div>
              <Link
                href="/leadership"
                className="inline-flex items-center justify-center gap-2 border border-gold px-6 py-3.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-navy"
              >
                Meet our leadership
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
