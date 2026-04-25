import { forwardRef } from 'react'
import Link from 'next/link'
import styles from './Button.module.css'

type Variant = 'primary' | 'ghost'

interface BaseProps {
  variant?: Variant
  arrow?: boolean
  className?: string
  children?: React.ReactNode
}

type ButtonAsButton = BaseProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined }
type ButtonAsLink = BaseProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsLink

const Button = forwardRef<HTMLButtonElement, ButtonAsButton>(
  ({ variant = 'primary', href, arrow = true, children, className = '', ...props }: ButtonProps, ref) => {
    const cls = [styles.btn, styles[variant as Variant], className].filter(Boolean).join(' ')

    const content = (
      <>
        {children}
        {arrow && <span className={styles.arrow} aria-hidden="true">→</span>}
      </>
    )

    if (href) {
      return (
        <Link href={href} className={cls}>
          {content}
        </Link>
      )
    }

    return (
      <button ref={ref} className={cls} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {content}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
