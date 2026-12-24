import type { Metadata } from 'next'
import { Clock, Mail, ShieldAlert } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from '@/components/contact-form'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = buildMetadata({
  title: 'Contact CIVENA ENERGY | Business & Media Inquiries',
  description:
    'Contact CIVENA ENERGY for general questions, business and partnership inquiries, media requests or technical research discussions. Reach our team by form or email.',
  path: '/contact',
  keywords: [
    'contact CIVENA ENERGY',
    'energy company contact',
    'business inquiry energy',
    'media inquiry energy',
    'energy partnership inquiry',
  ],
  image: '/images/energy-trading.webp',
  imageAlt: 'Major oil export terminal at golden hour with a docked tanker',
})

const inquiryGuide = [
  {
    title: 'General Inquiry',
    description: 'Questions about CIVENA ENERGY, our content or this website.',
  },
  {
    title: 'Business Inquiry',
    description: 'Commercial questions, supplier introductions and service-related enquiries.',
  },
  {
    title: 'Partnership Inquiry',
    description: 'Research collaboration, knowledge partnerships and institutional engagement.',
  },
  {
    title: 'Media Inquiry',
    description: 'Press requests, interviews with leadership and content permissions.',
  },
  {
    title: 'Technical Inquiry',
    description: 'Feedback or clarifications on refining, products and infrastructure topics.',
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Contact"
        title="Let’s start a conversation."
        description="Questions, research collaborations, media requests or business inquiries — we would be glad to hear from you and will respond thoughtfully."
        image="/images/energy-trading.webp"
        imageAlt="Major oil export terminal at golden hour with a docked tanker"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Contact', href: '/contact' },
        ]}
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <div className="mb-8">
              <p className="eyebrow text-gold-ink">Write to us</p>
              <h2 className="display-md mt-3 text-foreground">Tell us how we can help.</h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                Complete the form below and our team will route your message to the right person. Fields marked with * are
                required.
              </p>
            </div>
            <ContactForm />
          </Reveal>

          <aside className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="bg-navy p-7 text-background sm:p-8">
                <p className="eyebrow text-gold">Direct email</p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-4 inline-flex items-start gap-3 font-display text-xl font-bold tracking-tight text-background transition-colors hover:text-gold sm:text-2xl"
                >
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
                <p className="mt-4 text-sm leading-relaxed text-background/65">
                  Prefer email? Write to us directly and include the country or region you are contacting us from, so we can
                  route your inquiry appropriately.
                </p>
                <div className="mt-6 flex items-start gap-3 border-t border-background/10 pt-5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-background/65">
                    We aim to respond to genuine inquiries within <span className="text-background">two business days</span>.
                    Complex technical or business questions may take a little longer.
                  </p>
                </div>
              </div>

              <div className="border border-border bg-card p-7">
                <p className="eyebrow text-gold-ink">Inquiry types</p>
                <ul className="mt-4 divide-y divide-border">
                  {inquiryGuide.map((item) => (
                    <li key={item.title} className="py-3.5">
                      <p className="font-display text-sm font-bold text-foreground">{item.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-l-2 border-gold bg-muted/60 p-6">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" aria-hidden="true" />
                  <div>
                    <p className="eyebrow text-gold-ink">A note on scope</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      We cannot provide trading, investment, legal or tax advice, and we do not accept unsolicited commercial
                      offers through this form. Please do not send confidential pricing, personal identification documents or
                      other sensitive information — a general description of your question is enough to start.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
