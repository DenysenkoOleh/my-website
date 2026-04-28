'use client'

import { motion, useReducedMotion } from 'framer-motion'

export default function HeroVisual() {
  const prefersReduced = useReducedMotion()

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        minHeight: '300px',
      }}
    >
      {/* Outer ring */}
      <motion.div
        style={{
          position: 'absolute',
          width: 280,
          height: 280,
          borderRadius: '50%',
          border: '1px solid rgba(124,255,178,0.12)',
        }}
        animate={prefersReduced ? {} : { rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      {/* Middle ring with dashes */}
      <motion.div
        style={{
          position: 'absolute',
          width: 210,
          height: 210,
          borderRadius: '50%',
          border: '1px dashed rgba(124,255,178,0.18)',
        }}
        animate={prefersReduced ? {} : { rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      />

      {/* Inner ring */}
      <motion.div
        style={{
          position: 'absolute',
          width: 148,
          height: 148,
          borderRadius: '50%',
          border: '1px solid rgba(124,255,178,0.25)',
        }}
        animate={prefersReduced ? {} : { rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />

      {/* Orbiting dot on outer ring */}
      <motion.div
        style={{
          position: 'absolute',
          width: 280,
          height: 280,
        }}
        animate={prefersReduced ? {} : { rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        <div style={{
          position: 'absolute',
          top: -3,
          left: '50%',
          marginLeft: -3,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'var(--accent)',
          boxShadow: '0 0 8px rgba(124,255,178,0.8)',
        }} />
      </motion.div>

      {/* Orbiting rune on middle ring */}
      <motion.div
        style={{
          position: 'absolute',
          width: 210,
          height: 210,
        }}
        animate={prefersReduced ? {} : { rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      >
        <div style={{
          position: 'absolute',
          top: -8,
          left: '50%',
          marginLeft: -6,
          fontFamily: 'var(--font-display)',
          fontSize: '13px',
          color: 'rgba(124,255,178,0.6)',
          lineHeight: 1,
        }}>
          ᛏ
        </div>
      </motion.div>

      {/* Center rune */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'rgba(124,255,178,0.04)',
          border: '1px solid rgba(124,255,178,0.3)',
        }}
        animate={prefersReduced ? {} : {
          boxShadow: [
            '0 0 20px rgba(124,255,178,0.15)',
            '0 0 40px rgba(124,255,178,0.3)',
            '0 0 20px rgba(124,255,178,0.15)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span style={{
          fontSize: '36px',
          color: 'var(--accent)',
          textShadow: '0 0 20px rgba(124,255,178,0.6)',
          lineHeight: 1,
          userSelect: 'none',
        }}>
          ᛉ
        </span>
      </motion.div>

      {/* Four cardinal rune marks */}
      {[
        { rune: 'ᚨ', angle: 0 },
        { rune: 'ᛞ', angle: 90 },
        { rune: 'ᛃ', angle: 180 },
        { rune: 'ᚠ', angle: 270 },
      ].map(({ rune, angle }) => (
        <div
          key={rune}
          style={{
            position: 'absolute',
            width: 280,
            height: 280,
            transform: `rotate(${angle}deg)`,
          }}
        >
          <div style={{
            position: 'absolute',
            top: -10,
            left: '50%',
            marginLeft: -6,
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            color: 'rgba(124,255,178,0.3)',
            lineHeight: 1,
            transform: `rotate(-${angle}deg)`,
          }}>
            {rune}
          </div>
        </div>
      ))}
    </div>
  )
}
