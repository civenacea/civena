import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { PageHero } from '@/components/page-hero'
import { ContentSections } from '@/components/content-sections'
import type { ContentSection } from '@/lib/content/types'

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy | CIVENA ENERGY',
  description:
    'How CIVENA ENERGY collects, uses, stores and protects personal information submitted through civena.ir, including contact form data, email delivery and privacy rights.',
  path: '/privacy-policy',
  image: '/images/lng-terminal.webp',
  imageAlt: 'Coastal LNG terminal at blue hour',
})

const lastUpdated = '20 December 2026'

const sections: ContentSection[] = [
  {
    heading: 'Overview',
    paragraphs: [
      'CIVENA ENERGY respects your privacy. This Privacy Policy explains what information we collect through www.civena.ir (the “Website”), why we collect it, how we use and protect it, and the choices and rights available to you.',
      'If you have any questions about this policy or how your information is handled, please contact us at the email address below.',
    ],
  },
  {
    heading: 'Information we collect',
    paragraphs: ['We aim to collect only what we need to operate the Website and respond to inquiries.'],
    bullets: [
      'Information you provide: when you use our contact form, we collect your name, email address, organization (optional), country or region (optional), inquiry type, message and your consent confirmation.',
      'Technical information: our hosting and security infrastructure may record standard server log data such as IP address, browser type, requested pages and timestamps, used for security, diagnostics and abuse prevention.',
      'Optional analytics: if analytics tools are enabled by the Website operator (for example Google Analytics or Google Tag Manager), cookies or similar identifiers may be used to understand aggregate usage. When no analytics identifier is configured, those tools are not loaded.',
    ],
  },
  {
    heading: 'How we use information',
    bullets: [
      'To read, route and respond to your inquiry.',
      'To operate, secure, troubleshoot and improve the Website.',
      'To analyse aggregate usage patterns, if analytics is enabled.',
      'To comply with applicable legal obligations and enforce our Terms of Use.',
    ],
    paragraphs: [
      'We do not sell personal information, and we do not use contact form details for automated marketing or share them with third parties for their own advertising purposes.',
    ],
  },
  {
    heading: 'Why we process your information',
    paragraphs: [
      'Where required by law, we rely on your consent when you submit the contact form, which you may withdraw at any time by contacting us. We also process limited technical data on the basis of our legitimate interest in keeping the Website secure and available.',
    ],
  },
  {
    heading: 'Email delivery and service providers',
    paragraphs: [
      'Contact form submissions are converted into an email and delivered to our team through a third-party email service provider (currently Resend) acting on our instructions. The content of your message is transmitted to that provider solely to deliver the email.',
      'The Website is hosted on Vercel infrastructure, which processes technical data as part of hosting, content delivery, security and performance monitoring. These providers are bound by their own data protection commitments and are permitted to process data only for the services they provide to us.',
    ],
  },
  {
    heading: 'Cookies and similar technologies',
    paragraphs: [
      'The Website is designed to function without advertising or tracking cookies. If analytics identifiers are configured by the operator, analytics scripts may set cookies or use similar technologies to measure aggregate traffic. You can block or delete cookies through your browser settings; essential functionality will continue to work.',
    ],
  },
  {
    heading: 'Sharing, international transfers and retention',
    paragraphs: [
      'We share personal information only with service providers who help us operate the Website and respond to inquiries, or where required by law, regulation or a valid legal request. Our providers may process data in other countries; where required, we rely on appropriate safeguards for such transfers.',
      'Inquiry correspondence is retained only as long as needed to handle your request and maintain reasonable business records, after which it is deleted or archived in accordance with applicable law. Server logs are retained for a limited period for security and diagnostic purposes.',
    ],
  },
  {
    heading: 'Security',
    paragraphs: [
      'We apply reasonable technical and organizational measures to protect information against loss, misuse and unauthorized access, including encrypted HTTPS connections and restricted access to inquiry correspondence. No method of transmission or storage is completely secure, so please avoid sending sensitive personal, financial or confidential commercial information through the contact form.',
    ],
  },
  {
    heading: 'Your rights',
    paragraphs: [
      'Depending on where you live, you may have the right to access the personal information we hold about you, request correction or deletion, restrict or object to processing, withdraw consent, and request portability of data you provided. To exercise any of these rights, contact us using the details below. We may need to verify your identity before acting on a request.',
      'You may also have the right to lodge a complaint with your local data protection authority.',
    ],
  },
  {
    heading: 'Children’s privacy and third-party links',
    paragraphs: [
      'The Website is intended for professional and general informational audiences and is not directed to children under 16. We do not knowingly collect personal information from children.',
      'The Website links to external sources such as statistical agencies and international organizations. Those websites operate under their own privacy policies, and we are not responsible for their content or practices.',
    ],
  },
  {
    heading: 'Changes to this policy',
    paragraphs: [
      `We may update this Privacy Policy from time to time to reflect changes in our practices, technology or legal requirements. The “last updated” date at the top of this page will be revised accordingly. Please review this page periodically. This policy was last updated on ${lastUpdated}.`,
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Legal"
        title="Privacy Policy"
        description="How CIVENA ENERGY handles personal information submitted through this website."
        image="/images/lng-terminal.webp"
        imageAlt="Coastal LNG terminal with cryogenic storage tanks at blue hour"
        breadcrumbs={[
          { name: 'Home', href: '/' },
          { name: 'Privacy Policy', href: '/privacy-policy' },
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
            <p className="eyebrow text-gold-ink">Privacy contact</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              To ask a question or exercise a privacy right, email{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-foreground underline decoration-gold underline-offset-4"
              >
                {siteConfig.email}
              </a>{' '}
              with the subject “Privacy request”, or use our{' '}
              <Link href="/contact" className="font-medium text-foreground underline decoration-gold underline-offset-4">
                contact form
              </Link>
              . Please see also our{' '}
              <Link href="/terms" className="font-medium text-foreground underline decoration-gold underline-offset-4">
                Terms of Use
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
