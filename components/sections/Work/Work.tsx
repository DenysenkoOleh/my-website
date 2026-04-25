import SectionLabel from '@/components/ui/SectionLabel'
import WorkTile from './WorkTile'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import type { WorkItem } from '@/lib/sanity'
import styles from './Work.module.css'

interface WorkProps {
  items: WorkItem[]
}

export default function Work({ items }: WorkProps) {
  const featured = items.find((i) => i.featured)
  const secondary = items.filter((i) => !i.featured).slice(0, 2)

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.inner}>
        <SectionLabel num="03" label="Selected Work" context="2025—2026" />
        <h2 id="work-heading" className={styles.heading}>
          Sites our clients actually{' '}
          <span className="tv-accent">brag about</span>.
        </h2>
        <div className={styles.grid}>
          <RevealOnScroll>
            {featured && <WorkTile item={featured} />}
          </RevealOnScroll>
          <div className={styles.stacked}>
            {secondary.map((item, i) => (
              <RevealOnScroll key={item._id} delay={0.15 + i * 0.1}>
                <WorkTile item={item} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
