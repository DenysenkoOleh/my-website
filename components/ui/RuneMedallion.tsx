import styles from './RuneMedallion.module.css'

interface RuneMedallionProps {
  rune: string       // Unicode Elder Futhark character
  step: number       // 1–4
  active?: boolean
}

export default function RuneMedallion({ rune, step, active = false }: RuneMedallionProps) {
  return (
    <div className={active ? `${styles.medallion} ${styles.active}` : styles.medallion}>
      <span className={styles.step} aria-hidden="true">
        {String(step).padStart(2, '0')}
      </span>
      <span className={styles.rune} aria-hidden="true">{rune}</span>
    </div>
  )
}
