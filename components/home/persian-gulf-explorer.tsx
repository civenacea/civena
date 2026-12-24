'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { regionalMarkets } from '@/lib/content/markets'
import { cn } from '@/lib/utils'

const GulfMapCanvas = dynamic(() => import('./gulf-map-canvas').then((mod) => mod.GulfMapCanvas), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-navy-deep">
      <span className="eyebrow text-background/50">Loading regional map</span>
    </div>
  ),
})

export function PersianGulfExplorer() {
  const [selectedSlug, setSelectedSlug] = useState('saudi-arabia')
  const selected = regionalMarkets.find((market) => market.slug === selectedSlug) ?? regionalMarkets[0]

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="order-2 flex flex-col lg:order-1 lg:col-span-5">
        <div role="group" aria-label="Select a Persian Gulf market" className="flex flex-col">
          {regionalMarkets.map((market, index) => {
            const active = market.slug === selected.slug
            return (
              <button
                key={market.slug}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSlug(market.slug)}
                className={cn(
                  'group flex items-center justify-between gap-4 border-b border-background/10 py-3.5 text-left transition-all duration-300 first:border-t',
                  active ? 'border-b-gold/60 pl-4 text-background' : 'text-background/65 hover:pl-2 hover:text-background',
                )}
              >
                <span className="flex items-baseline gap-4">
                  <span className={cn('font-sans text-[0.65rem] tracking-[0.2em]', active ? 'text-gold' : 'text-background/35')}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg font-semibold tracking-tight sm:text-xl">{market.name}</span>
                </span>
                <span
                  className={cn(
                    'hidden text-right text-[0.68rem] uppercase tracking-[0.14em] sm:block',
                    active ? 'text-gold/90' : 'text-background/35',
                  )}
                >
                  {market.facts[0].value}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-8 border border-background/10 bg-background/[0.04] p-6 sm:p-7" aria-live="polite">
          <p className="eyebrow text-gold">{selected.eyebrow}</p>
          <h3 className="display-md mt-3 text-background">{selected.name}</h3>
          <p className="mt-4 text-sm leading-relaxed text-background/70">{selected.summary}</p>

          <ul className="mt-6 space-y-2.5">
            {selected.hubs.slice(0, 3).map((hub) => (
              <li key={hub.name} className="flex items-start gap-3 text-sm text-background/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <span className="font-medium text-background">{hub.name}</span>
                  <span className="block text-xs leading-relaxed text-background/50">{hub.role}</span>
                </span>
              </li>
            ))}
          </ul>

          <a
            href={`/regional-markets/${selected.slug}`}
            className="group mt-7 inline-flex items-center gap-2 font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-soft"
          >
            <span className="link-underline pb-1">Explore {selected.shortName} market profile</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      <div className="order-1 lg:order-2 lg:col-span-7">
        <div className="relative h-[340px] overflow-hidden border border-background/15 sm:h-[440px] lg:h-[660px]">
          <GulfMapCanvas market={selected} />
          <div className="pointer-events-none absolute bottom-3 left-3 z-[500] flex items-center gap-4 border border-background/15 bg-navy/85 px-3 py-2 text-[0.62rem] uppercase tracking-[0.14em] text-background/70 backdrop-blur-sm">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" /> Capital
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border border-gold bg-background" aria-hidden="true" /> Energy hub
            </span>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-background/40">
          Map for orientation only. Boundaries, names and labels do not imply any opinion on legal status or frontiers. Select a
          market above to focus the map. Satellite imagery © Esri, Maxar, Earthstar Geographics and the GIS User Community.
        </p>
      </div>
    </div>
  )
}
