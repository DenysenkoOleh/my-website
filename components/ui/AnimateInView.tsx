'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface AnimateInViewProps {
  children: React.ReactNode
  delay?: number
  className?: string
  variant?: 'fade' | 'tilt'
}

const EASE = [0.22, 1, 0.36, 1] as const

const fadeVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, delay },
  }),
}

const tiltVariants = {
  hidden: { opacity: 0, rotateX: 8, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: 0.8, ease: EASE, delay },
  }),
}

export default function AnimateInView({
  children,
  delay = 0,
  className,
  variant = 'fade',
}: AnimateInViewProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  const variants = variant === 'tilt' ? tiltVariants : fadeVariants

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      custom={delay}
      variants={variants}
      style={variant === 'tilt' ? { transformPerspective: 1000 } : undefined}
    >
      {children}
    </motion.div>
  )
}
