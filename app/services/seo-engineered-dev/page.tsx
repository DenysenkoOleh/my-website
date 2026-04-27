import type { Metadata } from 'next'
import ServicePage from '@/components/sections/ServicePage/ServicePage'

export const metadata: Metadata = {
  title: 'SEO-Engineered Development — Techno Vikings',
  description: 'Next.js builds wired for Core Web Vitals, structured data, and organic growth from day one.',
  alternates: { canonical: 'https://thetechnovikings.com/services/seo-engineered-dev' },
}

export default function SeoEngineeredDev() {
  return (
    <ServicePage
      name="SEO-Engineered Dev"
      tagline="Built to rank from line one of code."
      deliverables={[
        'Full technical SEO audit: crawlability, indexability, Core Web Vitals',
        'Next.js build with ISR, structured data (JSON-LD), and canonical tag architecture',
        'Sitemap.xml and robots.txt configured for your content model',
        'Google Search Console setup and first-month ranking baseline report',
        'Schema markup for your business type (Organization, Service, Article)',
      ]}
      steps={[
        { label: '1 week', title: 'Signal', desc: 'Keyword research, competitor gap analysis, crawl audit of your current site.' },
        { label: '1–2 weeks', title: 'Architecture', desc: 'URL structure, internal linking map, schema plan.' },
        { label: '4–8 weeks', title: 'Build', desc: 'Next.js implementation with every SEO signal baked in, not bolted on.' },
      ]}
      caseStudy={{
        domain: 'turbomax100.com',
        description: 'Canadian power tools retailer needed a new site that could rank. Full-stack build with SEO architecture embedded from the ground up.',
        stat: '3× organic traffic',
        duration: '90 days post-launch',
        price: 'Full package',
      }}
      pricing="Starting from $1,200 CAD"
      faqs={[
        { q: 'How long before I see ranking improvements?', a: 'Typically 60–90 days for new rankings. Technical fixes (speed, indexability) show within 2–4 weeks in Search Console.' },
        { q: 'Do you do ongoing SEO?', a: 'Not as a retainer, but we document everything so your team or a content agency can execute the strategy.' },
        { q: 'Is this only for new sites?', a: 'No. We also audit and fix existing sites without a full rebuild.' },
      ]}
    />
  )
}
