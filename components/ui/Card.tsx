'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Link from 'next/link'
import styles from './Card.module.css'

const IS_COARSE_POINTER =
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

interface CardProps {
  index: number
  total: number
  rune: string
  title: string
  description: string
  tags: string[]
  href?: string
}

export default function Card({ index, total, rune, title, description, tags, href }: CardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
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

  const idx = String(index).padStart(2, '0')
  const tot = String(total).padStart(2, '0')

  const card = (
    <>
      {/* Per-element perspective via Framer Motion's transformPerspective alias */}
      <motion.div
        ref={ref}
        className={styles.card}
        data-cursor="card"
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <span className={styles.rune} aria-hidden="true">{rune}</span>
        <div className={styles.index}>{idx} / {tot}</div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <div className={styles.footer}>
          <span className={styles.explore}>Explore</span>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </div>
      </motion.div>
    </>
  )

  if (href) {
    return <Link href={href} style={{ textDecoration: 'none', display: 'block' }}>{card}</Link>
  }

  return card
}
