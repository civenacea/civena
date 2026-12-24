import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { PageHero } from '@/components/page-hero'
import { ContentSections } from '@/components/content-sections'
import type { ContentSection } from '@/lib/content/types'

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Use | CIVENA ENERGY',
  description:
    'Terms of Use for www.civena.ir: informational purpose, no commercial offer or advice, intellectual property, acceptable use, third-party sources and limitation of liability.',
  path: '/terms',
  image: '/images/storage-terminal.webp',
  imageAlt: 'Aerial view of a large oil storage tank farm at golden hour',
})

const lastUpdated = '20 December 2026'

const sections: ContentSection[] = [
  {
    heading: 'Acceptance of these terms',
    paragraphs: [
      'These Terms of Use govern your access to and use of www.civena.ir (the “Website”), operated under the CIVENA ENERGY brand. By accessing or using the Website, you agree to these terms. If you do not agree, please do not use the Website.',
    ],
  },
  {
    heading: 'Informational purpose only',
    paragraphs: [
      'All content on the Website — including articles, market profiles, business area descriptions, maps and data summaries — is provided for general educational and informational purposes only.',
      'Nothing on the Website constitutes an offer, solicitation, recommendation, endorsement or commitment to buy, sell, trade, store, transport or supply any petroleum, petrochemical, energy product, security, financial instrument or service. Nothing constitutes investment, trading, legal, tax, accounting or other professional advice, and you should not rely on it as a substitute for advice from a qualified professional.',
    ],
  },
  {
    heading: 'No commercial relationship',
    paragraphs: [
      'Your use of the Website, or any inquiry submitted through it, does not create a commercial, fiduciary, advisory or agency relationship between you and CIVENA ENERGY. Any future commercial engagement would be subject to separate written agreements, internal approvals and all applicable laws, sanctions, export controls, licensing and compliance requirements.',
      'CIVENA ENERGY is an independent brand in development. References to business areas describe industry topics and intended areas of focus; they are not statements that CIVENA ENERGY currently owns assets, holds licenses or conducts regulated activities in those areas.',
    ],
  },
  {
    heading: 'Market information and third-party sources',
    paragraphs: [
      'Market, industry and regional information is compiled from publicly available sources believed to be reliable, including statistical agencies, international organisations and company disclosures. Such information may be delayed, incomplete, revised or superseded, and forward-looking commentary is inherently uncertain.',
      'We do not guarantee the accuracy, completeness or timeliness of any information on the Website. Where current figures matter, you should consult primary sources directly. Links to third-party websites are provided for convenience and reference only; we do not control those websites and do not endorse their content, products or privacy practices.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'The Website, including its text, design, graphics, compilation, structure and the CIVENA ENERGY name and logo, is owned by or licensed to CIVENA ENERGY and is protected by applicable intellectual property laws.',
      'You may view, download and print pages for your own personal, non-commercial reference. You may quote short extracts with clear attribution to CIVENA ENERGY and a link to the original page. Any other reproduction, modification, republication, framing, scraping or commercial exploitation requires our prior written permission.',
      'Third-party trademarks, maps, tiles and source materials remain the property of their respective owners.',
    ],
  },
  {
    heading: 'Acceptable use',
    paragraphs: ['When using the Website, you agree not to:'],
    bullets: [
      'Use the Website in any way that breaches applicable laws or regulations.',
      'Attempt to gain unauthorised access to the Website, its servers or related systems.',
      'Introduce malicious code, interfere with functionality or conduct excessive automated scraping that degrades service.',
      'Submit false, misleading, abusive, defamatory or unlawful content through the contact form, or use it to distribute spam or unsolicited commercial offers.',
      'Misrepresent your identity or affiliation with any person or organisation.',
    ],
  },
  {
    heading: 'Submissions through the contact form',
    paragraphs: [
      'If you submit an inquiry, you confirm that the information is accurate and that you have the right to share it. You grant us permission to use the information solely to respond to your inquiry and as described in our Privacy Policy. Please do not send confidential, proprietary or sensitive information through the contact form.',
      'We may disregard or decline any inquiry at our discretion, including unsolicited commercial proposals or requests that would require us to provide regulated advice or services.',
    ],
  },
  {
    heading: 'Disclaimers and limitation of liability',
    paragraphs: [
      'The Website is provided on an “as is” and “as available” basis. To the maximum extent permitted by applicable law, CIVENA ENERGY disclaims all warranties, express or implied, including implied warranties of merchantability, fitness for a particular purpose and non-infringement, and does not warrant that the Website will be uninterrupted, error-free or free of harmful components.',
      'To the maximum extent permitted by applicable law, CIVENA ENERGY and its team, contributors and partners will not be liable for any indirect, incidental, special, consequential or punitive loss, or for any loss of profit, revenue, data, opportunity or goodwill, arising out of or in connection with your use of, or inability to use, the Website or any reliance on its content.',
      'Nothing in these terms excludes or limits liability that cannot be excluded or limited under applicable law.',
    ],
  },
  {
    heading: 'Changes and governing law',
    paragraphs: [
      'We may modify, suspend or discontinue any part of the Website, and may update these Terms of Use from time to time. The “last updated” date above will be revised when changes are made; continued use after changes take effect constitutes acceptance.',
      'These terms are subject to applicable laws. Any dispute arising in connection with the Website or these terms will be subject to the competent courts, without prejudice to any mandatory consumer protections available to you in your country of residence.',
    ],
  },
]

export default function TermsPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Legal"
        title="Terms of Use"
        description="The rules and conditions that apply when you use the CIVENA ENERGY website."
        image="/images/storage-terminal.webp"
        imageAlt="Aerial view of a large oil storage tank farm at golden hour"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Terms of Use', href: '/terms' },
        ]}
      />

      <section className="bg-background py-16 sm:py-20">
        <div className="container-narrow">
          <p className="border-b border-border pb-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Last updated: {lastUpdated}
          </p>
          <div className="mt-10">
            <ContentSections sections={sections} />
          </div>
          <div className="mt-14 border-l-2 border-gold bg-muted/60 px-6 py-5">
            <p className="eyebrow text-gold-ink">Questions about these terms</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Please email{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-foreground underline decoration-gold underline-offset-4"
              >
                {siteConfig.email}
              </a>{' '}
              or visit our{' '}
              <Link href="/contact" className="font-medium text-foreground underline decoration-gold underline-offset-4">
                contact page
              </Link>
              . See also our{' '}
              <Link href="/privacy-policy" className="font-medium text-foreground underline decoration-gold underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
