import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service — Techno Vikings',
  alternates: { canonical: 'https://thetechnovikings.com/terms' },
}

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
        <article style={{ padding: 'var(--sp-12) var(--sp-6)', maxWidth: '680px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'var(--fs-3xl)', fontWeight: 'var(--fw-medium)', marginBottom: 'var(--sp-8)' }}>
            Terms of Service
          </h1>
          <p style={{ color: 'var(--fg-muted)', marginBottom: 'var(--sp-6)' }}>
            Last updated: April 25, 2026
          </p>
          <p style={{ color: 'var(--fg-muted)', lineHeight: 'var(--lh-normal)', marginBottom: 'var(--sp-6)' }}>
            By using the Techno Vikings website and engaging our services, you agree to these terms.
            All work is delivered by Techno Vikings Inc., registered in British Columbia, Canada.
          </p>
          <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-medium)', marginBottom: 'var(--sp-4)', marginTop: 'var(--sp-8)' }}>
            Services
          </h2>
          <p style={{ color: 'var(--fg-muted)', lineHeight: 'var(--lh-normal)', marginBottom: 'var(--sp-6)' }}>
            We provide web design, development, SEO, AI integration, and brand identity services.
            Project terms, deliverables, and payment schedules are defined in individual client agreements.
          </p>
          <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-medium)', marginBottom: 'var(--sp-4)', marginTop: 'var(--sp-8)' }}>
            Contact
          </h2>
          <p style={{ color: 'var(--fg-muted)', lineHeight: 'var(--lh-normal)' }}>
            Questions? Email us at{' '}
            <a href="mailto:oleh@thetechnovikings.com" style={{ color: 'var(--accent)' }}>
              oleh@thetechnovikings.com
            </a>
          </p>
        </article>
      </main>
      <Footer />
    </>
  )
}
