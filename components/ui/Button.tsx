'use client'

import { forwardRef, useRef } from 'react'
import Link from 'next/link'
import { useMotionValue, useSpring, motion } from 'framer-motion'
import styles from './Button.module.css'

type Variant = 'primary' | 'ghost'

interface BaseProps {
  variant?: Variant
  arrow?: boolean
  className?: string
  children?: React.ReactNode
  hoverText?: string
}

type ButtonAsButton = BaseProps & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined }
type ButtonAsLink = BaseProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsLink

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', href, arrow = true, children, className = '', hoverText, ...props }, ref) => {
    const btnRef = useRef<HTMLDivElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const springX = useSpring(x, { stiffness: 150, damping: 15 })
    const springY = useSpring(y, { stiffness: 150, damping: 15 })

    const handleMouseMove = (e: React.MouseEvent) => {
      if (variant !== 'primary') return
      if (window.matchMedia('(pointer: coarse)').matches) return
      const rect = btnRef.current?.getBoundingClientRect()
      if (!rect) return
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 100) {
        x.set(Math.max(-12, Math.min(12, dx * 0.25)))
        y.set(Math.max(-12, Math.min(12, dy * 0.25)))
      }
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    const cls = [styles.btn, styles[variant as Variant], className].filter(Boolean).join(' ')
    const hasHoverCls = hoverText ? styles.hasHover : ''

    const content = (
      <span className={styles.inner}>
        <span className={styles.defaultLabel}>
          {children}
          {arrow && <span className={styles.arrow} aria-hidden="true">→</span>}
        </span>
        {hoverText && (
          <span className={styles.hoverLabel} aria-hidden="true">
            {hoverText}
            {arrow && <span className={styles.arrow} aria-hidden="true">→</span>}
          </span>
        )}
      </span>
    )

    if (href) {
      return (
        <motion.div
          ref={btnRef}
          style={{ x: springX, y: springY, display: 'inline-flex' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <Link href={href} className={[cls, hasHoverCls].filter(Boolean).join(' ')}>
            {content}
          </Link>
        </motion.div>
      )
    }

    return (
      <motion.div
        ref={btnRef}
        style={{ x: springX, y: springY, display: 'inline-flex' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <button
          ref={ref}
          className={[cls, hasHoverCls].filter(Boolean).join(' ')}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {content}
        </button>
      </motion.div>
    )
  }
)

Button.displayName = 'Button'
export default Button
