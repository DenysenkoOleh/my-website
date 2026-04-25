import SectionLabel from '@/components/ui/SectionLabel'
import WorkTile from './WorkTile'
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
          {featured && <WorkTile item={featured} />}
          <div className={styles.stacked}>
            {secondary.map((item) => (
              <WorkTile key={item._id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
