import SectionLabel from '@/components/ui/SectionLabel'
import WorkTile from './WorkTile'
import AnimateInView from '@/components/ui/AnimateInView'
import SplitHeading from '@/components/ui/SplitHeading'
import type { WorkItem } from '@/lib/sanity'
import styles from './Work.module.css'

const FALLBACK: WorkItem[] = [
  { _id: 'cleangecko', title: 'The Clean Gecko', slug: { current: 'cleangecko' }, year: 2025, category: 'Full redesign', stat: '$2,500 CAD', accentColor: 'rune', featured: true, sortOrder: 0, url: 'https://thecleangecko.com' },
  { _id: 'turbomax', title: 'Turbomax 100', slug: { current: 'turbomax' }, year: 2025, category: 'E-commerce + SEO', stat: '3× organic traffic', accentColor: 'ember', featured: false, sortOrder: 1, url: 'https://turbomax100.com' },
  { _id: 'pochut', title: 'Pochut-Chut', slug: { current: 'pochut' }, year: 2025, category: 'NGO platform', stat: '200+ queries/day', accentColor: 'electric', featured: false, sortOrder: 2, url: 'https://pochut-chut.org' },
  { _id: 'esko', title: 'Esko', slug: { current: 'esko' }, year: 2025, category: 'Brand redesign', stat: '4 weeks', accentColor: 'rune', featured: false, sortOrder: 3, url: 'https://esko.ua' },
]

interface WorkProps {
  items: WorkItem[]
}

export default function Work({ items }: WorkProps) {
  const source = items.length > 0 ? items : FALLBACK
  const featured = source.find((i) => i.featured)
  const secondary = source.filter((i) => !i.featured).slice(0, 3)

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.inner}>
        <SectionLabel num="03" label="Selected Work" context="2025—2026" />
        <SplitHeading
          id="work-heading"
          className={styles.heading}
          accentWords={['brag']}
        >
          Sites our clients actually brag about.
        </SplitHeading>
        <div className={styles.grid} style={{ perspective: '1000px' }}>
          <AnimateInView variant="tilt">
            {featured && <WorkTile item={featured} />}
          </AnimateInView>
          <div className={styles.stacked}>
            {secondary.map((item, i) => (
              <AnimateInView key={item._id} delay={0.15 + i * 0.06} variant="tilt">
                <WorkTile item={item} />
              </AnimateInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
