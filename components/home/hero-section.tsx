'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const headlineLines = [
  { text: 'Energy', tone: 'light' as const },
  { text: 'Beyond', tone: 'gold' as const },
  { text: 'Boundaries.', tone: 'light' as const },
]

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const ease = [0.22, 1, 0.36, 1] as const

  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  })

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy text-background">
      <Image
        src="/images/hero-persian-gulf.webp"
        alt="The Persian Gulf energy coastline at golden hour, with offshore platforms and tanker traffic"
        fill
        priority
        quality={82}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/15" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-navy/65" aria-hidden="true" />
      <div
        className="absolute left-[70%] top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold/35 to-transparent lg:block"
        aria-hidden="true"
      />

      <div className="container-editorial relative flex flex-1 flex-col justify-end pb-8 pt-40 sm:pt-48">
        <motion.div {...fadeUp(0.1)} className="flex items-center gap-4">
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          <p className="eyebrow text-gold">Persian Gulf Perspective · Global Energy Vision</p>
        </motion.div>

        <h1 className="display-hero mt-7 max-w-6xl">
          {headlineLines.map((line, index) => (
            <span key={line.text} className="block overflow-hidden pb-1">
              <motion.span
                className={`block ${line.tone === 'gold' ? 'text-gold' : 'text-background'}`}
                initial={reduceMotion ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.2 + index * 0.12, ease }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p {...fadeUp(0.65)} className="mt-8 max-w-2xl text-base leading-relaxed text-background/75 sm:text-lg">
          Illuminating the forces shaping world energy — from Persian Gulf crude, refining and infrastructure to the markets,
          trade flows and ideas that connect them.
        </motion.p>

        <motion.div {...fadeUp(0.8)} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/business"
            className="inline-flex items-center justify-center border border-gold bg-gold px-8 py-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-navy transition-colors duration-300 hover:bg-gold-soft"
          >
            Explore Our Business
          </Link>
          <Link
            href="/insights"
            className="inline-flex items-center justify-center border border-background/30 px-8 py-4 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-background transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            Read Insights
          </Link>
        </motion.div>

        <motion.div
          {...fadeUp(0.95)}
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-background/15 pb-4 pt-6"
        >
          <a
            href="#intro"
            className="group inline-flex items-center gap-3 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-background/60 transition-colors hover:text-gold"
          >
            <ArrowDown className="h-4 w-4 text-gold transition-transform duration-500 group-hover:translate-y-1" aria-hidden="true" />
            Scroll to explore
          </a>
          <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-background/45">
            8 Markets · 8 Business Areas · Global Outlook
          </p>
        </motion.div>
      </div>
    </section>
  )
}
