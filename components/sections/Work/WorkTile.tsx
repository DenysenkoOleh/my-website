'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion'
import type { WorkItem } from '@/lib/sanity'
import styles from './WorkTile.module.css'

const IS_COARSE_POINTER =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

const SLUG_TO_IMAGE: Record<string, string> = {
  cleangecko: '/work/cleangecko.jpg',
  turbomax:   '/work/turbomax.jpg',
  pochut:     '/work/pochut.jpg',
  esko:       '/work/esko.jpg',
}

interface WorkTileProps {
  item: WorkItem
}

export default function WorkTile({ item }: WorkTileProps) {
  const [flipped, setFlipped] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (IS_COARSE_POINTER || flipped) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const imgSrc = SLUG_TO_IMAGE[item.slug.current] ?? null

  return (
    <div
      ref={ref}
      className={styles.tileWrapper}
      data-cursor="card"
      style={{ perspective: '800px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setFlipped((v) => !v)}
      role="button"
      tabIndex={0}
      aria-label={flipped ? `${item.title} — click to close` : `${item.title} — click for details`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((v) => !v) } }}
    >
      <motion.div
        className={styles.flipper}
        style={flipped ? { rotateY: 180 } : { rotateX, rotateY, transformPerspective: 800 }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Front face */}
        <div className={[styles.tile, styles.face].join(' ')}>
          <div className={styles.art}>
            {imgSrc ? (
              <Image
                src={imgSrc}
                alt={`${item.title} website screenshot`}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            ) : (
              <div className={[styles.glow, styles[item.accentColor]].join(' ')} aria-hidden="true" />
            )}
            <div className={styles.grid} aria-hidden="true" />
            <div className={styles.inset} aria-hidden="true" />
            <div className={styles.ticks} aria-hidden="true">
              <span>{item.title}</span>
              <span>{item.year}</span>
            </div>
            <div className={styles.band}>
              <div className={styles.category}>{item.category}</div>
              <div className={[styles.stat, styles[item.accentColor]].join(' ')}>
                {item.stat}
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </div>
            </div>
            {/* Flip hint */}
            <span className={styles.flipHint} aria-hidden="true">tap for details</span>
          </div>
        </div>

        {/* Back face */}
        <div className={[styles.tile, styles.face, styles.back].join(' ')}>
          <div className={[styles.backGlow, styles[item.accentColor]].join(' ')} aria-hidden="true" />
          <div className={styles.backContent}>
            <span className={styles.backRune} aria-hidden="true">ᛉ</span>
            <h3 className={styles.backTitle}>{item.title}</h3>
            <div className={styles.backMeta}>
              <span className={styles.backMetaItem}>{item.category}</span>
              <span className={styles.backMetaItem}>{item.year}</span>
            </div>
            <div className={[styles.backStat, styles[item.accentColor]].join(' ')}>{item.stat}</div>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.backLink}
                onClick={(e) => e.stopPropagation()}
              >
                Visit site ↗
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
