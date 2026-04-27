'use client'

import { motion, useReducedMotion } from 'framer-motion'
import styles from './Hero.module.css'

interface HeroHeadingProps {
  id: string
}

const WORDS = [
  { text: 'Build', accent: false },
  { text: 'websites', accent: false },
  { text: 'that', accent: false },
  { text: 'rank,', accent: true },
  { text: 'convert,', accent: false },
  { text: 'and', accent: false },
  { text: 'stand', accent: false },
  { text: 'the', accent: false },
  { text: 'test.', accent: false },
]

export default function HeroHeading({ id }: HeroHeadingProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <h1 id={id} className={styles.h1}>
        {WORDS.map((w, i) => (
          <span
            key={i}
            style={{ display: 'inline-block', marginRight: i < WORDS.length - 1 ? '0.25em' : undefined }}
            className={w.accent ? 'tv-accent' : undefined}
          >
            {w.text}
          </span>
        ))}
      </h1>
    )
  }

  return (
    <h1 id={id} className={styles.h1}>
      {WORDS.map((w, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: i < WORDS.length - 1 ? '0.25em' : undefined }}
          className={w.accent ? 'tv-accent' : undefined}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.6 + i * 0.08 }}
        >
          {w.text}
        </motion.span>
      ))}
    </h1>
  )
}
