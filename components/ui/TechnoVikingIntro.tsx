'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function TechnoVikingIntro() {
  const [visible, setVisible] = useState(false)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return
    if (sessionStorage.getItem('tv-intro-seen')) return
    sessionStorage.setItem('tv-intro-seen', '1')
    setVisible(true)
    const timer = setTimeout(() => setVisible(false), 2000)
    return () => clearTimeout(timer)
  }, [prefersReduced])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          onClick={() => setVisible(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: '#000',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            cursor: 'pointer',
          }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/techno-viking.gif"
            alt=""
            style={{ maxHeight: '70vh', maxWidth: '90vw', objectFit: 'contain' }}
          />
          <span style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '13px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent, #7CFFB2)',
          }}>
            ᛉ TECHNO VIKINGS
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
