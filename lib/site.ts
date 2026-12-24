export const siteConfig = {
  name: 'CIVENA ENERGY',
  shortName: 'CIVENA',
  companyLabel: 'CIVENA ENERGY',
  tagline: 'ENERGY BEYOND BOUNDARIES.',
  url: 'https://www.civena.ir',
  email: 'contact.civena@gmail.com',
  ceo: {
    name: 'Seyed Ali Khorashadi Zadeh',
    role: 'Chief Executive Officer',
  },
  description:
    'CIVENA ENERGY is an internationally oriented energy brand exploring petroleum markets, refining knowledge, energy infrastructure and regional market intelligence across the Persian Gulf and global energy markets.',
  locale: 'en_US',
  founded: '2026',
} as const

export const mainNav = [
  { label: 'About', href: '/about' },
  { label: 'Business', href: '/business' },
  { label: 'Regional Markets', href: '/regional-markets' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Insights', href: '/insights' },
] as const

export const gulfCountries = [
  'Iran',
  'Iraq',
  'Saudi Arabia',
  'United Arab Emirates',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
] as const

export const inquiryTypes = [
  'General Inquiry',
  'Business Inquiry',
  'Partnership Inquiry',
  'Media Inquiry',
  'Technical Inquiry',
] as const
