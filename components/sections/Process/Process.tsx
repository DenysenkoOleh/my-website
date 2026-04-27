import SectionLabel from '@/components/ui/SectionLabel'
import RuneMedallion from '@/components/ui/RuneMedallion'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import SplitHeading from '@/components/ui/SplitHeading'
import styles from './Process.module.css'

const STEPS = [
  { rune: 'ᚨ', title: 'Signal', desc: 'Audit + 12-week map', duration: '1 week', active: true },
  { rune: 'ᛞ', title: 'Design', desc: 'Visual system + prototypes', duration: '2–3 weeks', active: false },
  { rune: 'ᛏ', title: 'Forge', desc: 'Next.js build + integrations', duration: '4–6 weeks', active: false },
  { rune: 'ᛃ', title: 'Harvest', desc: 'Launch + measurement', duration: 'Ongoing', active: false },
]

export default function Process() {
  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <div className={styles.inner}>
        <SectionLabel num="04" label="Process" context="From signal to harvest" />
        <SplitHeading
          id="process-heading"
          className={styles.heading}
          accentWords={['launch.']}
        >
          A calm, deliberate path to launch.
        </SplitHeading>
        <div className={styles.ribbon}>
          {STEPS.map((step, i) => (
            <RevealOnScroll key={step.title} delay={i * 0.12} className={styles.step}>
              <RuneMedallion rune={step.rune} step={i + 1} active={step.active} />
              <div className={styles.title}>{step.title}</div>
              <p className={styles.desc}>{step.desc}</p>
              <span className={styles.pill}>{step.duration}</span>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
