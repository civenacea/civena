import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { HeroSection } from '@/components/home/hero-section'
import { IntroSection } from '@/components/home/intro-section'
import { BusinessGrid } from '@/components/home/business-grid'
import { MapSection } from '@/components/home/map-section'
import { ValueChainSection } from '@/components/home/value-chain-section'
import { SustainabilitySection } from '@/components/home/sustainability-section'
import { InsightsSection } from '@/components/home/insights-section'
import { LeadershipSection } from '@/components/home/leadership-section'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = buildMetadata({
  title: 'CIVENA ENERGY | Energy Beyond Boundaries',
  description:
    'CIVENA ENERGY explores global petroleum markets, refining, energy infrastructure and regional market intelligence across the Persian Gulf and beyond.',
  path: '/',
  keywords: [
    'international energy company',
    'global energy markets',
    'oil and gas industry insights',
    'Persian Gulf energy',
    'energy market intelligence',
    'petroleum industry',
  ],
  image: '/images/hero-persian-gulf.webp',
  imageAlt: 'The Persian Gulf energy coastline at golden hour',
})

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <BusinessGrid />
      <MapSection />
      <ValueChainSection />
      <SustainabilitySection />
      <InsightsSection />
      <LeadershipSection />
      <CtaBand />
    </>
  )
}
