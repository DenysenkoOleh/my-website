import type { MetadataRoute } from 'next'
import { getJournalPosts } from '@/lib/sanity'

const BASE_URL = 'https://thetechnovikings.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getJournalPosts()

  const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE_URL}/journal/${p.slug.current}`,
    lastModified: new Date(p.publishedAt),
  }))

  return [
    { url: BASE_URL, lastModified: new Date() },
    { url: `${BASE_URL}/journal`, lastModified: posts[0] ? new Date(posts[0].publishedAt) : new Date() },
    { url: `${BASE_URL}/services/modern-redesigns`, lastModified: new Date() },
    { url: `${BASE_URL}/services/seo-engineered-dev`, lastModified: new Date() },
    { url: `${BASE_URL}/services/ai-chatbots`, lastModified: new Date() },
    { url: `${BASE_URL}/services/brand-identity`, lastModified: new Date() },
    ...postEntries,
  ]
}
