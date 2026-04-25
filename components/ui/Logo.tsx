import Link from 'next/link'
import Image from 'next/image'
import styles from './Logo.module.css'

interface LogoProps {
  variant?: 'nav' | 'wordmark'
}

export default function Logo({ variant = 'nav' }: LogoProps) {
  if (variant === 'wordmark') {
    return (
      <Image
        src="/brand/logo-wordmark.png"
        alt="Techno Vikings"
        width={180}
        height={40}
        className={styles.image}
      />
    )
  }

  return (
    <Link href="/" className={styles.nav} aria-label="Techno Vikings home">
      <span className={styles.mark} aria-hidden="true">ᛉ</span>
      <span className={styles.wordmark}>Techno Vikings</span>
    </Link>
  )
}
