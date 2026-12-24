import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Compass, Handshake, ShieldCheck } from 'lucide-react'
import { buildMetadata, personJsonLd } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { LogoMark } from '@/components/brand/logo'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = buildMetadata({
  title: 'Leadership & Vision | CIVENA ENERGY',
  description:
    'Meet CIVENA ENERGY leadership: Chief Executive Officer Seyed Ali Khorashadi Zadeh on strategy, editorial integrity, regional engagement and responsible growth.',
  path: '/leadership',
  keywords: [
    'CIVENA ENERGY leadership',
    'Seyed Ali Khorashadi Zadeh',
    'energy company CEO',
    'energy leadership vision',
    'CIVENA ENERGY CEO',
  ],
  image: '/images/leadership.webp',
  imageAlt: 'Looking up at the glass facade of a modern corporate tower at dusk',
})

const responsibilities = [
  'Strategic direction and brand development',
  'Editorial standards and research priorities',
  'Regional engagement and institutional relationships',
  'Compliance-aware, responsible growth',
]

const principles = [
  {
    icon: Compass,
    title: 'Clarity over noise',
    description:
      'Leadership means deciding what matters and explaining it plainly — especially in a sector that rewards patience over reaction.',
  },
  {
    icon: ShieldCheck,
    title: 'Substance over claims',
    description:
      'Trust is earned through accuracy and consistency. We would rather publish less and get it right than chase attention with exaggeration.',
  },
  {
    icon: Handshake,
    title: 'Partnership over transaction',
    description:
      'Long-term relationships with readers, experts and institutions matter more than any single conversation or deal.',
  },
]

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Leadership"
        title="Leadership & vision."
        description="The strategic direction behind CIVENA ENERGY — and the perspective our Chief Executive Officer brings to a complex industry."
        image="/images/leadership.webp"
        imageAlt="Looking up at the glass facade of a modern corporate tower at dusk"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Leadership', href: '/leadership' },
        ]}
      />

      <section className="bg-background py-20 sm:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold-ink">Chief Executive Officer</p>
            <h2 className="display-lg mt-3 text-foreground">{siteConfig.ceo.name}</h2>

            <div className="prose-editorial mt-7">
              <p className="text-lg text-foreground sm:text-xl sm:leading-relaxed">
                {siteConfig.ceo.name} serves as Chief Executive Officer of CIVENA ENERGY, leading the development of the brand’s
                strategy, editorial direction and external relationships.
              </p>
              <p>
                His approach rests on a conviction that energy businesses must combine commercial discipline with technical
                literacy and regional awareness. As the brand grows, that perspective guides how CIVENA ENERGY chooses the
                markets it studies, the partnerships it explores and the standards it applies to its work.
              </p>
              <p>
                In an early-stage organisation, leadership is hands-on by necessity. The CEO works closely with the editorial
                and research functions, reviews public-facing content for accuracy and tone, and represents the brand in
                conversations with industry participants and institutions.
              </p>
            </div>

            <div className="mt-10">
              <p className="eyebrow text-gold-ink">Areas of responsibility</p>
              <ul className="mt-5 grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-t border-border py-4 text-[0.95rem] leading-relaxed text-foreground/85"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              To contact the Office of the CEO regarding a leadership, media or institutional inquiry, please write to{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-foreground underline decoration-gold underline-offset-4"
              >
                {siteConfig.email}
              </a>{' '}
              or use our{' '}
              <Link href="/contact" className="font-medium text-foreground underline decoration-gold underline-offset-4">
                contact form
              </Link>
              .
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden bg-navy text-background">
                <div className="relative h-56">
                  <Image
                    src="/images/leadership.webp"
                    alt="Glass facade of a modern corporate tower reflecting the evening sky"
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    quality={80}
                    className="object-cover opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" aria-hidden="true" />
                </div>
                <div className="-mt-10 px-7 pb-8">
                  <div className="relative inline-flex h-16 w-16 items-center justify-center border border-gold/60 bg-navy">
                    <LogoMark tone="light" className="h-10 w-10" />
                  </div>
                  <p className="eyebrow mt-5 text-gold">Chief Executive Officer</p>
                  <p className="mt-2 font-display text-2xl font-bold leading-tight">{siteConfig.ceo.name}</p>
                  <p className="mt-1 text-sm text-background/60">{siteConfig.companyLabel}</p>
                  <div className="mt-6 border-t border-background/10 pt-5">
                    <p className="text-sm leading-relaxed text-background/65">
                      Direct, research-led and long-term in outlook — building an energy brand that earns trust through
                      accuracy.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-gold px-6 py-3.5 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold hover:text-navy"
                    >
                      Office of the CEO
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Leadership principles"
            title="How we lead, as a young company."
            description="Three principles shape the decisions we take as the brand takes shape."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.08} className="h-full">
                <div className="h-full border border-border bg-card p-7 shadow-sm">
                  <principle.icon className="h-6 w-6 text-gold-ink" aria-hidden="true" />
                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-foreground">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{principle.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
    </>
  )
}
