import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { ArrowLink } from '@/components/arrow-link'
import { siteConfig } from '@/lib/site'

export function LeadershipSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-background sm:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        aria-hidden="true"
      />
      <div className="container-editorial grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <p className="eyebrow text-gold">Leadership</p>
          </div>
          <h2 className="display-lg mt-4 max-w-xl text-background">
            A clear vision for a complex industry.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-background/75 sm:text-[1.0625rem]">
            CIVENA ENERGY is led by Chief Executive Officer{' '}
            <span className="font-medium text-background">{siteConfig.ceo.name}</span>, whose approach to energy combines
            commercial discipline with a deep respect for technical detail and regional context.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-background/65">
            The brand is being built around a simple conviction: in an industry shaped by long cycles and sudden shocks, clear
            thinking is a strategic advantage. Our role is to connect the technical, commercial and regional perspectives that
            too often sit apart.
          </p>

          <div className="mt-9 flex items-center gap-5 border-l border-gold/60 pl-5">
            <div>
              <p className="font-display text-lg font-bold text-background">{siteConfig.ceo.name}</p>
              <p className="mt-0.5 text-sm text-background/55">{siteConfig.ceo.role}</p>
            </div>
          </div>

          <ArrowLink href="/leadership" tone="light" className="mt-9">
            Leadership & vision
          </ArrowLink>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-deep">
              <Image
                src="/images/leadership.webp"
                alt="Looking up at the glass facade of a modern corporate tower reflecting the evening sky"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                quality={80}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute inset-x-5 bottom-5 border border-gold/40 bg-navy/90 p-6 backdrop-blur-sm sm:inset-x-8 sm:bottom-8 sm:p-7">
              <p className="eyebrow text-gold">Chief Executive Officer</p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-background sm:text-[1.7rem]">
                {siteConfig.ceo.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-background/60">
                Setting the strategic direction for CIVENA ENERGY and its commitment to clarity, integrity and long-term
                thinking.
              </p>
            </div>
            <div className="absolute -left-4 -top-4 hidden h-32 w-32 border border-gold/45 sm:block" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
