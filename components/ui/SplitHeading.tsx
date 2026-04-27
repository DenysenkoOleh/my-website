'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
  children: string
  accentWords?: string[]
}

export default function SplitHeading({
  as: Tag = 'h2',
  id,
  className,
  children,
  accentWords = [],
}: SplitHeadingProps) {
  const prefersReduced = useReducedMotion()
  const words = children.split(' ')

  if (prefersReduced) {
    return (
      <Tag id={id} className={className}>
        {words.map((word, i) => (
          <span
            key={i}
            style={{ display: 'inline-block', marginRight: '0.25em' }}
            className={accentWords.map(w => w.replace(/[.,]/g, '')).includes(word.replace(/[.,]/g, '')) ? 'tv-accent' : undefined}
          >
            {word}
          </span>
        ))}
      </Tag>
    )
  }

  return (
    <Tag id={id} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.25em' }}
          className={accentWords.map(w => w.replace(/[.,]/g, '')).includes(word.replace(/[.,]/g, '')) ? 'tv-accent' : undefined}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  )
}
