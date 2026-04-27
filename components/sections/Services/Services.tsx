import SectionLabel from '@/components/ui/SectionLabel'
import Card from '@/components/ui/Card'
import AnimateInView from '@/components/ui/AnimateInView'
import SplitHeading from '@/components/ui/SplitHeading'
import styles from './Services.module.css'

const SERVICES = [
  {
    index: 1,
    rune: 'ᛃ',
    title: 'Modern Redesigns',
    description: 'Transform outdated sites into fast, conversion-ready platforms with polished UX and purposeful motion.',
    tags: ['Design', 'UX', 'Motion'],
    href: '/services/modern-redesigns',
  },
  {
    index: 2,
    rune: 'ᛏ',
    title: 'SEO-Engineered Dev',
    description: 'Next.js builds wired for Core Web Vitals, structured data, and organic growth from day one.',
    tags: ['Next.js', 'Schema', 'CWV'],
    href: '/services/seo-engineered-dev',
  },
  {
    index: 3,
    rune: 'ᚨ',
    title: 'AI Chatbots',
    description: 'LLM-powered assistants trained on your content — from RAG pipelines to full platform integrations.',
    tags: ['LLM', 'RAG', 'Integrations'],
    href: '/services/ai-chatbots',
  },
  {
    index: 4,
    rune: 'ᛞ',
    title: 'Brand & Identity',
    description: 'Visual systems, token-based design languages, and guidelines that scale across every touchpoint.',
    tags: ['Identity', 'Tokens', 'Guidelines'],
    href: '/services/brand-identity',
  },
]

export default function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <div className={styles.inner}>
        <SectionLabel num="02" label="Services" context="Four pillars" />
        <SplitHeading
          id="services-heading"
          className={styles.heading}
          accentWords={['sharper.']}
        >
          Everything you need to ship sharper.
        </SplitHeading>
        <div className={styles.grid}>
          {SERVICES.map((s, i) => (
            <AnimateInView key={s.title} delay={i * 0.06}>
              <Card {...s} total={4} />
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
