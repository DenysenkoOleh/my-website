'use client'

import { motion } from 'framer-motion'

export default function FooterRune() {
  return (
    <motion.span
      aria-hidden="true"
      animate={{
        textShadow: [
          '0 0 8px rgba(124,255,178,0.3)',
          '0 0 20px rgba(124,255,178,0.8)',
          '0 0 8px rgba(124,255,178,0.3)',
        ],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        repeatDelay: 6.5,
        ease: 'easeInOut',
      }}
    >
      ᛉ
    </motion.span>
  )
}
