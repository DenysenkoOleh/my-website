'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import styles from './Hero.module.css'

function CountUp({ to, duration = 1.2 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (prefersReduced) { setCount(to); return }
    let start: number | null = null
    let rafId: number
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / (duration * 1000), 1)
      setCount(Math.floor(progress * to))
      if (progress < 1) rafId = requestAnimationFrame(step)
      else setCount(to)
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [inView, to, duration, prefersReduced])

  return <span ref={ref}>{count}</span>
}

const TRUST = [
  { numericValue: 16, suffix: ' yr', sub: 'Combined craft', isCount: true },
  { display: 'Boutique', sub: 'Studio practice', isCount: false },
  { display: 'Next.js', sub: 'App Router stack', isCount: false },
  { display: 'Worldwide', sub: 'Based in Vernon, BC', isCount: false },
]

export default function HeroTrustBar() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className={styles.trustBar} role="list" aria-label="Key credentials">
      {TRUST.map((item) => (
        <div key={item.sub} className={styles.trustCell} role="listitem">
          <div className={styles.trustNum}>
            {item.isCount && 'numericValue' in item ? (
              <motion.span
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.3 }}
              >
                <CountUp to={item.numericValue as number} />{item.suffix}
              </motion.span>
            ) : (
              <motion.span
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {'display' in item ? item.display : ''}
              </motion.span>
            )}
          </div>
          <div className={styles.trustSub}>{item.sub}</div>
        </div>
      ))}
    </div>
  )
}
