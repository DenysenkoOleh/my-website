import type { Metadata, Viewport } from 'next'
import { spaceGrotesk, inter, jetbrainsMono } from '@/lib/fonts'
import '@/styles/globals.css'
import TechnoVikingIntro from '@/components/ui/TechnoVikingIntro'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0B',
}

export const metadata: Metadata = {
  title: 'Techno Vikings — Forge · Ship · Rank',
  description:
    "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
  metadataBase: new URL('https://thetechnovikings.com'),
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Techno Vikings — Forge · Ship · Rank',
    description:
      "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
    url: 'https://thetechnovikings.com',
    siteName: 'Techno Vikings',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techno Vikings — Forge · Ship · Rank',
    description: "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
  },
  alternates: { canonical: 'https://thetechnovikings.com' },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Techno Vikings',
  legalName: 'Techno Vikings Inc.',
  url: 'https://thetechnovikings.com',
  logo: {
    '@type': 'ImageObject',
    url: 'https://thetechnovikings.com/brand/logo-wordmark.png',
  },
  description: "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
  email: 'oleh@thetechnovikings.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '6250 Quail Road',
    addressLocality: 'Vernon',
    addressRegion: 'BC',
    addressCountry: 'CA',
  },
  areaServed: { '@type': 'Country', name: 'Canada' },
  sameAs: [],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Techno Vikings Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Modern Redesigns',
          description:
            'Transform outdated sites into fast, conversion-ready platforms with polished UX and purposeful motion.',
          url: 'https://thetechnovikings.com/#services',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'SEO-Engineered Development',
          description:
            'Next.js builds wired for Core Web Vitals, structured data, and organic growth from day one.',
          url: 'https://thetechnovikings.com/#services',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Chatbots',
          description:
            'LLM-powered assistants trained on your content — from RAG pipelines to full platform integrations.',
          url: 'https://thetechnovikings.com/#services',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Brand & Identity',
          description:
            'Visual systems, token-based design languages, and guidelines that scale across every touchpoint.',
          url: 'https://thetechnovikings.com/#services',
        },
      },
    ],
  },
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Techno Vikings',
  url: 'https://thetechnovikings.com',
  description: "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
  publisher: { '@type': 'Organization', name: 'Techno Vikings', url: 'https://thetechnovikings.com' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <TechnoVikingIntro />
        {children}
      </body>
    </html>
  )
}
