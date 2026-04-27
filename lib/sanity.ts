import { createClient } from 'next-sanity'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

export interface WorkItem {
  _id: string
  title: string
  slug: { current: string }
  year: number
  category: string
  stat: string
  accentColor: 'rune' | 'ember' | 'electric'
  featured: boolean
  sortOrder: number
  url?: string
  image?: {
    _type: 'image'
    asset: { _type: 'reference'; _ref: string }
    hotspot?: { x: number; y: number }
  }
}

export interface JournalPost {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  excerpt: string
  body: unknown[]
}

export async function getWorkItems(): Promise<WorkItem[]> {
  return sanityClient.fetch(
    `*[_type == "workItem"] | order(sortOrder asc)`,
    {},
    { next: { revalidate: 60 } },
  )
}

export async function getJournalPosts(): Promise<JournalPost[]> {
  return sanityClient.fetch(
    `*[_type == "journalPost"] | order(publishedAt desc)`,
    {},
    { next: { revalidate: 60 } },
  )
}

export async function getJournalPost(slug: string): Promise<JournalPost | null> {
  return sanityClient.fetch(
    `*[_type == "journalPost" && slug.current == $slug][0]`,
    { slug },
    { next: { revalidate: 60 } },
  )
}
