import styles from './Card.module.css'

interface CardProps {
  index: number       // 1–4
  total: number       // 4
  rune: string        // Unicode rune character
  title: string
  description: string
  tags: string[]
}

export default function Card({ index, total, rune, title, description, tags }: CardProps) {
  const idx = String(index).padStart(2, '0')
  const tot = String(total).padStart(2, '0')

  return (
    <div className={styles.card}>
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
    </div>
  )
}
