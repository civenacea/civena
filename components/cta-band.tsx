import Link from 'next/link'
import { Reveal } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-background sm:py-28">
      <div
        className="absolute inset-y-0 left-1/2 hidden w-px bg-gradient-to-b from-transparent via-gold/25 to-transparent lg:block"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden="true" />
      <div className="container-editorial relative">
        <Reveal className="max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <p className="eyebrow text-gold">Start a dialogue</p>
          </div>
          <h2 className="display-xl mt-5 text-background">
            Let&apos;s connect the future of{' '}
            <span className="text-gold">energy</span>.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-background/70 sm:text-lg">
            Whether you are exploring a market question, a research collaboration or a business inquiry, our team welcomes a
            clear, respectful conversation.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-gold bg-gold px-8 py-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-navy transition-colors hover:bg-gold-soft"
            >
              Start a Conversation
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center justify-center gap-2 border border-background/25 px-8 py-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-background transition-colors hover:border-gold hover:text-gold"
            >
              {siteConfig.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
