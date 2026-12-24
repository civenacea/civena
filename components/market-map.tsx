'use client'

import dynamic from 'next/dynamic'
import type { RegionalMarket } from '@/lib/content/types'

const GulfMapCanvas = dynamic(() => import('./home/gulf-map-canvas').then((mod) => mod.GulfMapCanvas), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-navy-deep">
      <span className="eyebrow text-background/50">Loading map</span>
    </div>
  ),
})

export function MarketMap({ market }: { market: RegionalMarket }) {
  return (
    <div>
      <div className="relative h-[300px] overflow-hidden border border-border bg-navy">
        <GulfMapCanvas market={market} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-[500] flex items-center gap-3 border border-background/15 bg-navy/85 px-2.5 py-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-background/70 backdrop-blur-sm">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" /> Capital
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full border border-gold bg-background" aria-hidden="true" /> Hub
          </span>
        </div>
      </div>
      <p className="mt-2.5 text-[0.7rem] leading-relaxed text-muted-foreground/80">
        {market.name} · key locations. Map for orientation only; boundaries and names do not imply any opinion on legal status
        or frontiers. Satellite imagery © Esri, Maxar, Earthstar Geographics and the GIS User Community.
      </p>
    </div>
  )
}
