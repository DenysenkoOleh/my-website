import { describe, it, expect, vi, beforeEach } from 'vitest'

const { mockFetch } = vi.hoisted(() => ({ mockFetch: vi.fn() }))

vi.mock('next-sanity', () => ({
  createClient: vi.fn(() => ({ fetch: mockFetch })),
}))

import { getWorkItems, getJournalPosts, getJournalPost } from './sanity'

describe('Sanity fetch helpers', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('getWorkItems calls fetch with workItem query and revalidate:60', async () => {
    const items = [
      { _id: '1', title: 'NORDFORGE', slug: { current: 'nordforge' }, year: 2026,
        category: 'E-commerce', stat: '+218%', accentColor: 'rune', featured: true, sortOrder: 0 },
    ]
    mockFetch.mockResolvedValueOnce(items)
    const result = await getWorkItems()
    expect(result).toEqual(items)
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('workItem'),
      {},
      { next: { revalidate: 60 } },
    )
  })

  it('getJournalPosts calls fetch with journalPost query and revalidate:60', async () => {
    const posts = [
      { _id: '1', title: 'Post', slug: { current: 'post' },
        publishedAt: '2026-01-01', excerpt: 'Ex', body: [] },
    ]
    mockFetch.mockResolvedValueOnce(posts)
    const result = await getJournalPosts()
    expect(result).toEqual(posts)
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('journalPost'),
      {},
      { next: { revalidate: 60 } },
    )
  })

  it('getJournalPost returns null for unknown slug', async () => {
    mockFetch.mockResolvedValueOnce(null)
    const result = await getJournalPost('unknown')
    expect(result).toBeNull()
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('slug.current'),
      { slug: 'unknown' },
      { next: { revalidate: 60 } },
    )
  })
})
