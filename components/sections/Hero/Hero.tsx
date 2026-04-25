import Button from '@/components/ui/Button'
import styles from './Hero.module.css'

const TRUST = [
  { num: '16 yr', sub: 'Combined craft' },
  { num: '4', sub: 'Sites delivered' },
  { num: 'Next.js', sub: 'App Router stack' },
  { num: 'Canada', sub: 'Registered business' },
]

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.glowGreen} aria-hidden="true" />
      <div className={styles.glowEmber} aria-hidden="true" />

      <div className={styles.inner}>
        <p className={styles.metaRow}>
          <span>TV · 2026 / R.07</span>
          <span aria-hidden="true">|</span>
          <span>
            <span className={styles.pulseDot} aria-hidden="true" />
            {' '}Accepting Q3 projects
          </span>
          <span aria-hidden="true">|</span>
          <span>Canada</span>
        </p>

        <p className={styles.eyebrow}>Web, forged to ship</p>

        <h1 id="hero-heading" className={styles.h1}>
          Build websites that{' '}
          <span className="tv-accent">rank</span>
          {', '}convert, and stand the test.
        </h1>

        <div className={styles.leadRow}>
          <p className={styles.lead}>
            We turn outdated websites into fast, conversion-ready platforms — built with
            Next.js, engineered for search, and shipped with craft.
          </p>
          <div className={styles.ctaGroup}>
            <Button href="#contact" variant="primary">Start a project</Button>
            <Button href="#work" variant="ghost">View our work</Button>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.trustBar} role="list" aria-label="Key credentials">
          {TRUST.map(({ num, sub }) => (
            <div key={sub} className={styles.trustCell} role="listitem">
              <div className={styles.trustNum}>{num}</div>
              <div className={styles.trustSub}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
