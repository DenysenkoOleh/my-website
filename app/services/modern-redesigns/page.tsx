import type { Metadata } from 'next'
import ServicePage from '@/components/sections/ServicePage/ServicePage'

export const metadata: Metadata = {
  title: 'Modern Redesigns — Techno Vikings',
  description: 'Turn your outdated site into a conversion machine. Next.js builds, Figma design systems, Core Web Vitals 90+.',
  alternates: { canonical: 'https://thetechnovikings.com/services/modern-redesigns' },
}

export default function ModernRedesigns() {
  return (
    <ServicePage
      name="Modern Redesigns"
      tagline="Turn your outdated site into a conversion machine."
      deliverables={[
        'Full UX and performance audit of your existing site',
        'Figma design system with your brand tokens and component library',
        'Next.js production build — every page, fully responsive',
        'Core Web Vitals score 90+ (Performance, Accessibility, SEO)',
        '30-day post-launch support and monitoring',
      ]}
      steps={[
        { label: '1 week', title: 'Audit', desc: 'We review your existing site, analytics, and competitors. You get a written findings doc.' },
        { label: '2–3 weeks', title: 'Design', desc: 'Full Figma prototype. One round of revisions included.' },
        { label: '4–10 weeks', title: 'Build & launch', desc: 'Next.js build, content migration, QA, go-live.' },
      ]}
      caseStudy={{
        domain: 'esko.ua',
        description: 'Ukrainian e-commerce site needed a full redesign from a legacy PHP stack. Delivered in 4 weeks with full content migration and SEO preservation.',
        stat: 'Full rebuild',
        duration: '4 weeks',
        price: '$800 CAD',
      }}
      pricing="Starting from $800 CAD"
      faqs={[
        { q: 'Do you work with existing WordPress or Shopify sites?', a: 'Yes — we migrate content and preserve SEO signals. Your existing Google rankings are protected through proper 301 redirects.' },
        { q: 'Will my Google rankings drop during the rebuild?', a: 'No. We implement proper 301 redirects and maintain your canonical structure throughout the build and post-launch.' },
        { q: 'What do I need to provide?', a: 'Your brand assets (logo, colours, fonts if you have them) and access to your current hosting. We handle the rest.' },
      ]}
    />
  )
}
