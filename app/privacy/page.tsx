import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — Techno Vikings',
  alternates: { canonical: 'https://thetechnovikings.com/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
        <article style={{ padding: 'var(--sp-12) var(--sp-6)', maxWidth: '680px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'var(--fs-3xl)', fontWeight: 'var(--fw-medium)', marginBottom: 'var(--sp-8)' }}>
            Privacy Policy
          </h1>
          <p style={{ color: 'var(--fg-muted)', marginBottom: 'var(--sp-6)' }}>
            Last updated: April 25, 2026
          </p>
          <p style={{ color: 'var(--fg-muted)', lineHeight: 'var(--lh-normal)', marginBottom: 'var(--sp-6)' }}>
            Techno Vikings Inc. ("we", "us", or "our") operates the website thetechnovikings.com.
            We respect your privacy and are committed to protecting your personal information.
          </p>
          <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-medium)', marginBottom: 'var(--sp-4)', marginTop: 'var(--sp-8)' }}>
            Information We Collect
          </h2>
          <p style={{ color: 'var(--fg-muted)', lineHeight: 'var(--lh-normal)', marginBottom: 'var(--sp-6)' }}>
            We collect information you provide directly to us through the contact form, including your
            name, email address, and project brief. We do not sell or share this information with third parties.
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
