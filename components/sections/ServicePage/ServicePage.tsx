import { Check } from 'lucide-react'
import SplitHeading from '@/components/ui/SplitHeading'
import Button from '@/components/ui/Button'
import ServiceFAQ from './ServiceFAQ'
import styles from './ServicePage.module.css'

interface ServiceStep {
  label: string
  title: string
  desc: string
}

interface CaseStudy {
  domain: string
  description: string
  stat: string
  duration: string
  price: string
}

interface FAQItem {
  q: string
  a: string
}

interface ServicePageProps {
  name: string
  tagline: string
  deliverables: string[]
  steps: ServiceStep[]
  caseStudy: CaseStudy
  pricing: string
  pricingNote?: string
  faqs: FAQItem[]
}

export default function ServicePage({
  name,
  tagline,
  deliverables,
  steps,
  caseStudy,
  pricing,
  pricingNote,
  faqs,
}: ServicePageProps) {
  return (
    <main>
      <section className={styles.hero} aria-labelledby="service-heading">
        <div className={styles.heroInner}>
          <SplitHeading id="service-heading" as="h1">
            {name}
          </SplitHeading>
          <p className={styles.tagline}>{tagline}</p>
          <div className={styles.heroCta}>
            <Button href="/#contact" variant="primary" hoverText="Let's talk">Start a project</Button>
            <Button href="/#services" variant="ghost" arrow={false}>All services</Button>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="deliverables-heading">
        <div className={styles.inner}>
          <span className={styles.sectionLabel}>What you get</span>
          <h2 id="deliverables-heading" className={styles.sectionHeading}>
            Everything included, nothing bolted on.
          </h2>
          <ul className={styles.deliverables} role="list">
            {deliverables.map((d) => (
              <li key={d} className={styles.deliverable}>
                <Check size={18} className={styles.checkIcon} aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.sectionDark} aria-labelledby="process-heading">
        <div className={styles.inner}>
          <span className={styles.sectionLabel}>How it works</span>
          <h2 id="process-heading" className={styles.sectionHeading}>
            A clear path from kick-off to launch.
          </h2>
          <ol className={styles.steps} role="list">
            {steps.map((step) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNum}>{step.label}</span>
                <div className={styles.stepContent}>
                  <span className={styles.stepTitle}>{step.title}</span>
                  <p {className={styles.stepDesc}>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="case-study-heading">
        <div className={styles.inner}>
          <span className={styles.sectionLabel}>Real result</span>
          <h2 id="case-study-heading" className={styles.sectionHeading}>
            Seen it work.
          </h2>
          <div className={styles.caseStudy}>
            <span className={styles.caseStudyDomain}>{caseStudy.domain}</span>
            <p className={styles.caseStudyText}>{caseStudy.description}</p>
            <div className={styles.caseStudyMeta}>
              <div className={styles.caseStudyMetaItem}>
                Outcome
                <span className={styles.caseStudyMetaValue}>{caseStudy.stat}</span>
              </div>
              <div className={styles.caseStudyMetaItem}>
                Duration
                <span className={styles.caseStudyMetaValue}>{caseStudy.duration}</span>
              </div>
              <div className={styles.caseStudyMetaItem}>
                Investment
                <span className={styles.caseStudyMetaValue}>{caseStudy.price}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionDark} aria-labelledby="pricing-heading">
        <div className={styles.inner}>
          <span className={styles.sectionLabel}>Investment</span>
          <h2 id="pricing-heading" className={styles.sectionHeading}>
            Transparent from day one.
          </h2>
          <div className={styles.pricingBlock}>
            <div className={styles.priceItem}>
              <div className={styles.priceTag}>{pricing}</div>
              <div className={styles.priceNote}>Every project is scoped individually</div>
            </div>
            {pricingNote && (
              <div className={styles.priceItem}>
                <div className={styles.priceTag}>{pricingNote}</div>
                <div className={styles.priceNote}>Bundled with site build</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq-heading">
        <div className={styles.inner}>
          <span className={styles.sectionLabel}>Questions</span>
          <h2 id="faq-heading" className={styles.sectionHeading}>
            Straight answers.
          </h2>
          <ServiceFAQ items={faqs} />
        </div>
      </section>

      <section className={styles.ctaBanner}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaHeading}>Ready to start?</h2>
          <Button href="/#contact" variant="primary" hoverText="Let's talk">
            Start a project
          </Button>
        </div>
      </section>
    </main>
  )
}
