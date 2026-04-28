'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Button from '@/components/ui/Button'
import HeroHeading from './HeroHeading'
import HeroTrustBar from './HeroTrustBar'
import HeroVisual from './HeroVisual'
import styles from './Hero.module.css'

export default function Hero() {
  const prefersReduced = useReducedMotion()
  const d = (n: number) => prefersReduced ? 0 : n

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.glowGreen} aria-hidden="true" />
      <div className={styles.glowEmber} aria-hidden="true" />

      <div className={styles.inner}>
        <motion.p
          className={styles.metaRow}
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: d(0.3) }}
        >
          <span>TV · 2026 / R.07</span>
          <span aria-hidden="true">|</span>
          <span className={styles.pulseDotWrapper} data-tooltip="Currently accepting new clients">
            <span className={styles.pulseDot} aria-hidden="true" />
            {' '}Accepting Q3 projects
          </span>
          <span aria-hidden="true">|</span>
          <span>Worldwide · Vernon, BC<span className={styles.terminalCursor} aria-hidden="true">_</span></span>
        </motion.p>

        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: d(0.4) }}
        >
          Web, forged to ship
        </motion.p>

        <HeroHeading id="hero-heading" />

        <div className={styles.visual}><HeroVisual /></div>

        <div className={styles.leadRow}>
          <motion.p
            className={styles.lead}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: d(1.6) }}
          >
            We rebuild outdated websites from the ground up. Fast Next.js builds,
            wired for search, shipped with craft. Worldwide.
          </motion.p>
          <motion.div
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: d(1.8) }}
          >
            <Button href="#contact" variant="primary" hoverText="Let's talk">Start a project</Button>
            <Button href="#work" variant="ghost">View our work</Button>
          </motion.div>
        </div>

        <div className={styles.divider} />

        <HeroTrustBar />
      </div>
    </section>
  )
}
