'use client'

import { motion, useReducedMotion, type Transition } from 'framer-motion'
import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  num: string
  label: string
  context: string
}

export default function SectionLabel({ num, label, context }: SectionLabelProps) {
  const prefersReduced = useReducedMotion()

  const lineMotionProps = prefersReduced
    ? {}
    : {
        initial: { pathLength: 0 },
        whileInView: { pathLength: 1 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.8, ease: 'easeInOut', delay: 0.2 } satisfies Transition,
      }

  return (
    <div className={styles.label}>
      <span className={styles.num}>{num}</span>
      <span className={styles.sep}>·</span>
      <span className={styles.name}>{label}</span>
      <span className={styles.sep}>·</span>
      <svg
        className={styles.hairlineSvg}
        width="48"
        height="1"
        viewBox="0 0 48 1"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M0 0.5 L48 0.5"
          stroke="var(--border)"
          strokeWidth="1"
          strokeLinecap="butt"
          {...lineMotionProps}
        />
      </svg>
      <span className={styles.ctx}>{context}</span>
    </div>
  )
}
