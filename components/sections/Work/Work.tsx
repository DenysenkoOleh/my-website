import SectionLabel from '@/components/ui/SectionLabel'
import WorkTile from './WorkTile'
import AnimateInView from '@/components/ui/AnimateInView'
import SplitHeading from '@/components/ui/SplitHeading'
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
