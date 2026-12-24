import type { ContentSection } from '@/lib/content/types'
import { slugifyHeading } from '@/lib/utils'

type ContentSectionsProps = {
  sections: ContentSection[]
  headingLevel?: 'h2' | 'h3'
}

export function ContentSections({ sections, headingLevel = 'h2' }: ContentSectionsProps) {
  const Heading = headingLevel

  return (
    <div className="space-y-12 sm:space-y-14">
      {sections.map((section) => {
        const id = section.id ?? slugifyHeading(section.heading)
        return (
          <section key={id} id={id} className="scroll-mt-28">
            <Heading className="font-display text-[1.5rem] font-bold leading-tight tracking-tight text-foreground sm:text-[1.75rem]">
              {section.heading}
            </Heading>

            {section.paragraphs && section.paragraphs.length > 0 && (
              <div className="prose-editorial mt-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-6 space-y-3.5">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3.5 text-[0.98rem] leading-relaxed text-foreground/80">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.table && (
              <figure className="mt-7 overflow-hidden border border-border bg-card">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    {section.table.caption && (
                      <caption className="border-b border-border bg-muted px-5 py-3 text-left font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {section.table.caption}
                      </caption>
                    )}
                    <thead>
                      <tr className="border-b border-border">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-5 py-3 font-sans text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-b border-border last:border-0">
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className={
                                cellIndex === 0
                                  ? 'px-5 py-3.5 align-top font-medium text-foreground'
                                  : 'px-5 py-3.5 align-top leading-relaxed text-muted-foreground'
                              }
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </figure>
            )}

            {section.callout && (
              <aside className="mt-6 border-l-2 border-gold bg-muted/60 px-5 py-4">
                <p className="font-display text-sm font-bold tracking-tight text-foreground">{section.callout.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{section.callout.body}</p>
              </aside>
            )}
          </section>
        )
      })}
    </div>
  )
}
