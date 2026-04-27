import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import FooterRune from '@/components/ui/FooterRune'
import styles from './Footer.module.css'

const SERVICES = [
  { label: 'Modern Redesigns', href: '/services/modern-redesigns' },
  { label: 'SEO-Engineered Dev', href: '/services/seo-engineered-dev' },
  { label: 'AI Chatbots', href: '/services/ai-chatbots' },
  { label: 'Brand & Identity', href: '/services/brand-identity' },
]
const COMPANY = ['About', 'Process', 'Journal', 'Work']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="about" className={styles.footer} aria-label="Site footer">
      <div className={styles.runeDivider} aria-hidden="true">
        <span className={styles.runeDividerLine} />
        <span className={styles.runeDividerGlyph}>ᛉ</span>
        <span className={styles.runeDividerLine} />
      </div>
      <div className={styles.inner}>
        <div className={styles.cols}>
          <div>
            <Logo variant="nav" />
            <p className={styles.blurb}>
              Bold. Premium. Futuristic. We forge websites that rank, convert, and stand the test.
            </p>
          </div>

          <div>
            <span className={styles.colLabel}>Services</span>
            <ul className={styles.links}>
              {SERVICES.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className={styles.link}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className={styles.colLabel}>Company</span>
            <ul className={styles.links}>
              {COMPANY.map((c) => (
                <li key={c}>
                  <Link href={`#${c.toLowerCase()}`} className={styles.link}>{c}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className={styles.colLabel}>Contact</span>
            <ul className={styles.links}>
              <li>
                <a href="mailto:oleh@thetechnovikings.com" className={styles.link}>
                  oleh@thetechnovikings.com
                </a>
              </li>
              <li><span className={styles.link}>Canada</span></li>
              <li>
                <Link href="#contact" className={styles.link}>Start a project</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <span className={styles.copy}>© {year} Techno Vikings Inc.</span>
          <span className={styles.tagline}>
            <FooterRune /> Forge · Ship · Rank
          </span>
          <span className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            {' · '}
            <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
