import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { ArrowLink } from '@/components/arrow-link'

const priorities = [
  {
    title: 'Emissions & flaring',
    description: 'Methane leak detection, flare gas recovery and efficient energy use in operations.',
  },
  {
    title: 'Water & waste stewardship',
    description: 'Produced water treatment, recycling and responsible management of catalysts and residues.',
  },
  {
    title: 'Cleaner energy investment',
    description: 'Solar, carbon capture, hydrogen and efficiency projects that prepare for a lower-carbon system.',
  },
]

export function SustainabilitySection() {
  return (
    <section className="grid bg-petroleum text-background lg:grid-cols-2">
      <Reveal className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[660px]">
        <Image
          src="/images/sustainability.webp"
          alt="Solar panels in the foreground with a coastal energy facility behind at sunset"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          quality={80}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-petroleum/40" aria-hidden="true" />
      </Reveal>

      <div className="flex items-center">
        <Reveal className="w-full px-6 py-16 sm:px-12 sm:py-20 lg:px-14 xl:px-20">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <p className="eyebrow text-gold">Sustainability</p>
          </div>
          <h2 className="display-lg mt-4 max-w-md text-background">Cleaner energy. Responsible growth.</h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-background/75">
            The energy transition is not a switch to be flipped. It is a long, capital-intensive transformation that must
            balance reliability and affordability with environmental responsibility. We follow the technologies, policies and
            investments that make that balance possible.
          </p>

          <ul className="mt-9 max-w-lg">
            {priorities.map((item) => (
              <li key={item.title} className="border-t border-background/15 py-4">
                <p className="font-display text-base font-semibold text-background">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-background/60">{item.description}</p>
              </li>
            ))}
          </ul>

          <ArrowLink href="/sustainability" tone="light" className="mt-9">
            Our sustainability perspective
          </ArrowLink>
        </Reveal>
      </div>
    </section>
  )
}
