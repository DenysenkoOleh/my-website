import type { Metadata } from 'next'
import ServicePage from '@/components/sections/ServicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Brand & Identity — Techno Vikings',
  description: 'Visual systems, token-based design languages, and guidelines that scale across every touchpoint.',
  alternates: { canonical: 'https://thetechnovikings.com/services/brand-identity' },
}

export default function BrandIdentity() {
  return (
    <ServicePage
      name="Brand & Identity"
      tagline="A visual system that scales from favicon to billboard."
      deliverables={[
        'Logo mark + wordmark in SVG (light, dark, monochrome variants)',
        'Colour palette with CSS custom property token system',
        'Typography pairing with licensed variable fonts',
        'Component library: buttons, cards, inputs, badges in Figma',
        "Brand guidelines PDF — usage rules, dos and don'ts, voice and tone",
      ]}
      steps={[
        { label: '1 week', title: 'Discovery', desc: 'Brand questionnaire, competitor visual audit, mood board.' },
        { label: '1–2 weeks', title: 'Concepts', desc: 'Three distinct directions. You pick one, we refine.' },
        { label: '1–2 weeks', title: 'Delivery', desc: 'Final files, Figma library, guidelines doc.' },
      ]}
      caseStudy={{
        domain: 'thecleangecko.com',
        description: 'Canadian cleaning service needed a brand from scratch before their site launch. Logo, colour system, and full component library delivered.',
        stat: 'Full brand system',
        duration: '16 weeks end-to-end',
        price: '$2,500 CAD',
      }}
      pricing="Starting from $600 CAD"
      pricingNote="From $1,800 CAD"
      faqs={[
        { q: 'Do I own the logo files?', a: 'Yes. You receive editable Figma source files and all exported SVGs. No licence fees, ever.' },
        { q: 'Can you match an existing brand?', a: 'Yes — if you have existing brand elements, we extend them rather than replace.' },
        { q: 'Do you do print design?', a: 'We focus on digital. For print (signage, packaging), we partner with a print specialist.' },
      ]}
    />
  )
}
