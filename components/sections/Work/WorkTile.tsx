'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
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

  const handleClick = () => {
    if (item.url) window.open(item.url, '_blank', 'noopener,noreferrer')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (item.url && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      window.open(item.url, '_blank', 'noopener,noreferrer')
    }
  }

  const imgSrc = SLUG_TO_IMAGE[item.slug.current] ?? null

  return (
    <>
      {/* Per-element perspective via Framer Motion's transformPerspective alias */}
      <motion.article
        ref={ref}
        className={[styles.tile, item.url ? styles.clickable : ''].filter(Boolean).join(' ')}
        data-cursor="card"
        aria-label={item.url ? `${item.title} — visit site` : item.title}
        role={item.url ? 'link' : undefined}
        tabIndex={item.url ? 0 : undefined}
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <div className={[styles.art, item.featured ? styles.featured : styles.stacked].join(' ')}>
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
