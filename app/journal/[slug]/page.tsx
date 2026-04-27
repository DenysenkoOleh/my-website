import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'
import { getJournalPost, getJournalPosts } from '@/lib/sanity'
import type { Metadata } from 'next'

export const revalidate = 60

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getJournalPosts()
  return posts.map((p) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getJournalPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} — Techno Vikings`,
    description: post.excerpt,
    alternates: { canonical: `https://thetechnovikings.com/journal/${slug}` },
  }
}

export default async function JournalPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getJournalPost(slug)
  if (!post) notFound()

  return (
    <>
      <Nav />
      <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
        <article style={{ padding: 'var(--sp-12) var(--sp-6)', maxWidth: '680px', margin: '0 auto' }}>
          <time
            dateTime={post.publishedAt}
            style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: 'var(--sp-5)' }}
          >
            {new Date(post.publishedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
          <h1 style={{ fontSize: 'var(--fs-3xl)', fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--tracking-tight)', lineHeight: 'var(--lh-snug)', marginBottom: 'var(--sp-8)' }}>
            {post.title}
          </h1>
          <div style={{ fontSize: 'var(--fs-base)', lineHeight: 'var(--lh-loose)', color: 'var(--fg-muted)' }}>
            <PortableText value={post.body as never} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
