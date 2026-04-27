import styles from './ServiceFAQ.module.css'

interface FAQItem {
  q: string
  a: string
}

interface ServiceFAQProps {
  items: FAQItem[]
}

export default function ServiceFAQ({ items }: ServiceFAQProps) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <details key={item.q} className={styles.item}>
          <summary>
            {item.q}
            <span className={styles.icon} aria-hidden="true">+</span>
          </summary>
          <p className={styles.answer}>{item.a}</p>
        </details>
      ))}
    </div>
  )
}
