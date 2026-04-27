'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { WorkItem } from '@/lib/sanity'
import styles from './WorkTile.module.css'

const IS_COARSE_POINTER =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

interface WorkTileProps {
  item: WorkItem
}

export default function WorkTile({ item }: WorkTileProps) {
  const ref = useRef<HTMLElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (IS_COARSE_POINTER) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <>
      {/* Per-element perspective via Framer Motion's transformPerspective alias */}
      <motion.article
        ref={ref}
        className={styles.tile}
        data-cursor="card"
        aria-label={item.title}
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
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
      </motion.article>
    </>
  )
}
