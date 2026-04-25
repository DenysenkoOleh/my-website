import type { WorkItem } from '@/lib/sanity'
import styles from './WorkTile.module.css'

interface WorkTileProps {
  item: WorkItem
}

export default function WorkTile({ item }: WorkTileProps) {
  return (
    <article className={styles.tile} aria-label={item.title}>
      <div className={[styles.art, item.featured ? styles.featured : styles.stacked].join(' ')}>
        <div className={[styles.glow, styles[item.accentColor]].join(' ')} aria-hidden="true" />
        <div className={styles.grid} aria-hidden="true" />
        <div className={styles.inset} aria-hidden="true" />
        <div className={styles.ticks} aria-hidden="true">
          <span>{item.title}</span>
          <span>{item.year}</span>
        </div>
        <div className={styles.band}>
          <div>
            <div className={styles.category}>{item.category}</div>
          </div>
          <div className={[styles.stat, styles[item.accentColor]].join(' ')}>
            {item.stat}
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </div>
        </div>
      </div>
    </article>
  )
}
