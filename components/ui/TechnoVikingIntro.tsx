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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          onClick={() => setVisible(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: '#0A0A0B',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            cursor: 'pointer',
            backgroundImage: `
              linear-gradient(rgba(124,255,178,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,255,178,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
          aria-hidden="true"
        >
          <span style={{
            fontFamily: 'monospace',
            fontSize: '11px',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'rgba(124,255,178,0.5)',
            marginBottom: '4px',
          }}>
            TV · 2026 / R.07 · LOADING
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/techno-viking.gif"
            alt=""
            style={{
              maxHeight: '65vh',
              maxWidth: '85vw',
              objectFit: 'contain',
              /* grayscale → high contrast → invert (white bg → black) → subtle green tint */
              filter: 'grayscale(1) contrast(2) invert(1) sepia(1) hue-rotate(100deg) saturate(3) brightness(1.3)',
              /* screen: now-black background becomes transparent, figure stays bright */
              mixBlendMode: 'screen',
            }}
          />
          <span style={{
            fontFamily: 'monospace',
            fontSize: '13px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#7CFFB2',
            textShadow: '0 0 20px rgba(124,255,178,0.6)',
          }}>
            ᛉ TECHNO VIKINGS
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
