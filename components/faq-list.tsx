import { ChevronDown } from 'lucide-react'
import type { Faq } from '@/lib/content/types'

export function FaqList({ faqs, title = 'Frequently asked questions' }: { faqs: Faq[]; title?: string }) {
  if (faqs.length === 0) return null

  return (
    <section aria-labelledby="faq-heading" className="scroll-mt-28">
      <p className="eyebrow text-gold-ink">Questions & answers</p>
      <h2 id="faq-heading" className="display-md mt-3 text-foreground">
        {title}
      </h2>
      <div className="mt-7 border-t border-border">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-b border-border py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-base font-semibold leading-snug tracking-tight text-foreground marker:hidden sm:text-lg [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <ChevronDown
                className="mt-1 h-4 w-4 shrink-0 text-gold-ink transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 max-w-3xl text-[0.95rem] leading-relaxed text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
