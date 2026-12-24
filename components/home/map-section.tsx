import { SectionHeading } from '@/components/section-heading'
import { PersianGulfExplorer } from '@/components/home/persian-gulf-explorer'

export function MapSection() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-background sm:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-24 h-[480px] w-[480px] border border-background/[0.06]"
        aria-hidden="true"
      />
      <div className="container-editorial relative">
        <SectionHeading
          tone="dark"
          eyebrow="Regional perspective"
          title="The heart of global energy."
          description="Eight markets, one connected basin. Explore the Persian Gulf through its capitals, export terminals and energy hubs — then follow the links into a deeper market profile."
          className="max-w-4xl"
        />
        <div className="mt-14">
          <PersianGulfExplorer />
        </div>
      </div>
    </section>
  )
}
