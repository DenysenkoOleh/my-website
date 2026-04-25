import type { Metadata } from 'next'
import { spaceGrotesk, inter } from '@/lib/fonts'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Techno Vikings — Forge · Ship · Rank',
  description:
    "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
  metadataBase: new URL('https://thetechnovikings.com'),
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
  },
  alternates: { canonical: 'https://thetechnovikings.com' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Techno Vikings',
  url: 'https://thetechnovikings.com',
  logo: 'https://thetechnovikings.com/brand/logo-wordmark.png',
  email: 'oleh@thetechnovikings.com',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'CA',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
