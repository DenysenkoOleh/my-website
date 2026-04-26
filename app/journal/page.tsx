import Link from 'next/link'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'
import SectionLabel from '@/components/ui/SectionLabel'
import { getJournalPosts } from '@/lib/sanity'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Journal — Techno Vikings',
  description: 'Thoughts on web performance, SEO, and the craft of building for the web.',
  alternates: { canonical: 'https://thetechnovikings.com/journal' },
}

export default async function JournalPage() {
  const posts = await getJournalPosts()

  return (
    <>
      <Nav />
      <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
        <section style={{ padding: 'var(--sp-12) var(--sp-6)', maxWidth: 'var(--container)', margin: '0 auto' }}>
          <SectionLabel num="06" label="Journal" context="Writing on the craft" />
          <h1 style={{ fontSize: 'var(--fs-3xl)', fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--tracking-tight)', marginBottom: 'var(--sp-10)' }}>
            Thoughts on building{' '}
            <span className="tv-accent">better</span>.
          </h1>

          {posts.length === 0 ? (
            <p style={{ color: 'var(--fg-dim)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-sm)', letterSpacing: '0.1em' }}>
              No posts yet. Check back soon.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-7)' }}>
              {posts.map((post) => (
                <li key={post._id} style={{ borderBottom: '1px solid var(--border-faint)', paddingBottom: 'var(--sp-7)' }}>
                  <Link href={`/journal/${post.slug.current}`} style={{ textDecoration: 'none' }}>
                    <time
                      dateTime={post.publishedAt}
                      style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: 'var(--sp-3)' }}
                    >
                      {new Date(post.publishedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                    <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-medium)', color: 'var(--fg)', marginBottom: 'var(--sp-3)', letterSpacing: 'var(--tracking-tight)' }}>
                      {post.title}
                    </h2>
                    <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-dim)', lineHeight: 'var(--lh-normal)', maxWidth: '62ch' }}>
                      {post.excerpt}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
