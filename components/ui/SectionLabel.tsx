import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  num: string       // "01"
  label: string     // "Services"
  context: string   // "Four pillars"
}

export default function SectionLabel({ num, label, context }: SectionLabelProps) {
  return (
    <div className={styles.label}>
      <span className={styles.num}>{num}</span>
      <span className={styles.sep}>·</span>
      <span className={styles.name}>{label}</span>
      <span className={styles.sep}>·</span>
      <span className={styles.hairline} aria-hidden="true" />
      <span className={styles.ctx}>{context}</span>
    </div>
  )
}
