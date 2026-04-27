'use client'

import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [onCard, setOnCard] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const dotPos = useRef({ x: -100, y: -100 })
  const trailPos = useRef({ x: -100, y: -100 })
  const raf = useRef<number>(0)
  const hoveredRef = useRef(false)
  const onCardRef = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    document.documentElement.classList.add('js-cursor')
    let alive = true

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }

      const target = e.target as Element
      const isInteractive = !!target.closest('a, button, [data-cursor="pointer"]')
      const isCard = !!target.closest('.card, [data-cursor="card"]')

      if (isInteractive !== hoveredRef.current) {
        hoveredRef.current = isInteractive
        setHovered(isInteractive)
      }
      if (isCard !== onCardRef.current) {
        onCardRef.current = isCard
        setOnCard(isCard)
      }
    }

    window.addEventListener('mousemove', onMove)

    const loop = () => {
      if (!alive) return

      const dot = dotRef.current
      const trail = trailRef.current
      if (dot && trail) {
        dotPos.current.x += (pos.current.x - dotPos.current.x) * 0.15
        dotPos.current.y += (pos.current.y - dotPos.current.y) * 0.15
        trailPos.current.x += (pos.current.x - trailPos.current.x) * 0.08
        trailPos.current.y += (pos.current.y - trailPos.current.y) * 0.08

        dot.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px)`
        trail.style.transform = `translate(${trailPos.current.x - 2}px, ${trailPos.current.y - 2}px)`
      }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)

    return () => {
      alive = false
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
      document.documentElement.classList.remove('js-cursor')
    }
  }, [])

  const dotStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: hovered ? '36px' : '8px',
    height: hovered ? '36px' : '8px',
    marginTop: hovered ? '-18px' : '-4px',
    marginLeft: hovered ? '-18px' : '-4px',
    borderRadius: '50%',
    background: hovered ? 'transparent' : 'var(--accent)',
    border: hovered ? '1px solid var(--accent)' : 'none',
    opacity: hovered ? 0.6 : 1,
    pointerEvents: 'none',
    zIndex: 9999,
    transition: 'width 0.2s ease, height 0.2s ease, margin 0.2s ease, background 0.2s ease, border 0.2s ease, opacity 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    color: 'var(--accent)',
  }

  const trailStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: 'var(--accent)',
    opacity: 0.4,
    pointerEvents: 'none',
    zIndex: 9998,
  }

  return (
    <>
      <div ref={dotRef} style={dotStyle} aria-hidden="true">
        {onCard && hovered && '↗'}
      </div>
      <div ref={trailRef} style={trailStyle} aria-hidden="true" />
    </>
  )
}
