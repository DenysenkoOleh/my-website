# Design Enhancement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Elevate the Techno Vikings site from AI-generated-feeling to production-ready agency quality by adding a three-layer animation system, fixing visual inconsistencies, and adding human-touch details.

**Architecture:** All work is in `.worktrees/build/` on branch `feature/build`. Animations use Framer Motion (already installed). New `AnimateInView` component replaces `RevealOnScroll`. Two new client child components (`HeroHeading`, `HeroTrustBar`) keep `Hero.tsx` as a server component. Custom cursor uses `requestAnimationFrame` lerp — no new dependencies.

**Tech Stack:** Next.js 14 App Router, TypeScript, CSS Modules, Framer Motion v12, Lucide React.

---

## File Map

```
NEW:
  components/ui/Cursor.tsx
  components/ui/AnimateInView.tsx
  components/ui/FooterRune.tsx
  components/sections/Hero/HeroHeading.tsx
  components/sections/Hero/HeroTrustBar.tsx

MODIFIED:
  styles/globals.css
  components/ui/Button.tsx + Button.module.css
  components/ui/Card.tsx + Card.module.css
  components/ui/SectionLabel.tsx + SectionLabel.module.css
  components/ui/RuneMedallion.module.css
  components/ui/Logo.module.css
  components/nav/Nav.tsx + Nav.module.css
  components/sections/Hero/Hero.tsx + Hero.module.css
  components/sections/Services/Services.tsx + Services.module.css
  components/sections/Work/Work.tsx + Work.module.css
  components/sections/Process/Process.tsx + Process.module.css
  components/sections/ContactCTA/ContactCTA.tsx + ContactCTA.module.css
  components/footer/Footer.tsx + Footer.module.css
  app/layout.tsx

DELETED:
  components/ui/RevealOnScroll.tsx
```

---

## Task 1: Global CSS fixes

**Files:**
- Modify: `styles/globals.css`
- Modify: `components/ui/Logo.module.css`

- [ ] **Step 1: Add noise texture + cursor class + scroll-margin fix to globals.css**

Open `styles/globals.css`. Replace the `section[id]` block and add noise texture after the `.tv-container` block:

```css
section[id] {
  scroll-margin-top: 72px;
}

/* Noise texture — printed/analog feel */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9998;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-repeat: repeat;
  background-size: 200px 200px;
}

/* Custom cursor — applied only when JS has loaded */
html.js-cursor,
html.js-cursor * {
  cursor: none !important;
}
```

- [ ] **Step 2: Fix Logo letter-spacing**

In `components/ui/Logo.module.css`, change:
```css
.wordmark {
  letter-spacing: 0.08em;  /* was 0.10em */
}
```

- [ ] **Step 3: Commit**

```bash
cd C:/Users/PC/my-website/.worktrees/build
git add styles/globals.css components/ui/Logo.module.css
git commit -m "fix: noise texture, cursor class, scroll-margin, logo letter-spacing"
```

---

## Task 2: Section CSS fixes — spacing, typography, borders

**Files:**
- Modify: `components/sections/Hero/Hero.module.css`
- Modify: `components/sections/Services/Services.module.css`
- Modify: `components/sections/Work/Work.module.css`
- Modify: `components/sections/Process/Process.module.css`
- Modify: `components/sections/ContactCTA/ContactCTA.module.css`
- Modify: `components/footer/Footer.module.css`

- [ ] **Step 1: Fix Hero.module.css — typography + glow blobs**

In `components/sections/Hero/Hero.module.css`:

```css
/* Change h1 */
.h1 {
  font-size: clamp(64px, 8vw, 120px);
  font-weight: var(--fw-medium);
  letter-spacing: -0.04em;   /* was -0.045em */
  line-height: 0.92;          /* was 0.95 */
  margin-bottom: var(--sp-8);
  max-width: 900px;
}

/* Change glow blobs */
.glowGreen {
  filter: blur(160px);   /* was blur(120px) */
  opacity: 0.09;          /* was 0.12 */
}

.glowEmber {
  filter: blur(160px);   /* was blur(110px) */
  opacity: 0.07;          /* was 0.10 */
}

/* Terminal cursor — add after .pulseDot block */
.terminalCursor {
  display: inline-block;
  color: var(--fg-dim);
  animation: blink 1s step-end infinite;
  margin-left: 2px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Pulse dot tooltip */
.pulseDotWrapper {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  position: relative;
}

.pulseDotWrapper::after {
  content: attr(data-tooltip);
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  background: var(--tv-ink-3);
  border: 1px solid var(--border);
  color: var(--fg-muted);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  white-space: nowrap;
  padding: 4px 8px;
  border-radius: var(--r-xs);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dur-fast) var(--ease-out);
}

.pulseDotWrapper:hover::after {
  opacity: 1;
}

/* Trust bar label size */
.trustSub {
  font-family: var(--font-mono);
  font-size: var(--fs-sm);   /* was var(--fs-xs) */
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--fg-dim);
}
```

- [ ] **Step 2: Fix Services.module.css — padding + heading size**

In `components/sections/Services/Services.module.css`:

```css
.section {
  padding: var(--sp-10) var(--sp-6);   /* was var(--sp-12) */
  background: var(--bg);
}

.heading {
  font-size: clamp(36px, 4vw, 52px);   /* was var(--fs-3xl) */
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-9);
  max-width: 600px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;   /* was 20px */
}
```

- [ ] **Step 3: Fix Work.module.css — padding + border-top + heading size**

In `components/sections/Work/Work.module.css`:

```css
.section {
  padding: var(--sp-10) var(--sp-6);   /* was var(--sp-12) */
  background: var(--tv-black);
  border-top: 1px solid var(--border-strong);
}

.heading {
  font-size: clamp(36px, 4vw, 52px);   /* was var(--fs-3xl) */
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-9);
  max-width: 600px;
}
```

- [ ] **Step 4: Fix Process.module.css — padding, connector top, heading, badge style**

In `components/sections/Process/Process.module.css`:

```css
.section {
  padding: var(--sp-10) var(--sp-6);   /* was var(--sp-12) */
  background: var(--bg);
}

.heading {
  font-size: clamp(36px, 4vw, 52px);   /* was var(--fs-3xl) */
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-10);
  max-width: 560px;
}

/* Fix connector line vertical position */
.ribbon::before {
  top: 40px;   /* was 44px */
}

/* Replace pill with code-comment style */
.pill {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: 0.10em;
  color: var(--accent);
  background: transparent;   /* remove background */
  border-radius: 0;          /* remove radius */
  padding: 0;                /* remove padding */
}

.pill::before {
  content: '// ';
  opacity: 0.6;
}
```

- [ ] **Step 5: Fix ContactCTA.module.css — padding + input focus pseudo**

In `components/sections/ContactCTA/ContactCTA.module.css`:

```css
.section {
  position: relative;
  overflow: hidden;
  padding: var(--sp-9) var(--sp-6);   /* was var(--sp-12) */
  background: var(--bg);
}

.heading {
  font-size: clamp(36px, 4vw, 52px);   /* was var(--fs-3xl) */
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-5);
}

/* Input focus line draw */
.field {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  position: relative;
}

.field::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--accent);
  transition: width var(--dur-base) var(--ease-out);
  pointer-events: none;
}

.field:focus-within::after {
  width: 100%;
}
```

- [ ] **Step 6: Fix Footer.module.css — border-top + tagline size**

In `components/footer/Footer.module.css`:

```css
.footer {
  background: var(--tv-black);
  padding: var(--sp-10) var(--sp-6) var(--sp-7);
  border-top: 1px solid var(--border-strong);
}

.tagline {
  font-family: var(--font-mono);
  font-size: var(--fs-sm);   /* was var(--fs-xs) */
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent);
}
```

- [ ] **Step 7: Fix SectionLabel.module.css — tighten margin**

In `components/ui/SectionLabel.module.css`, change margin-bottom from `var(--sp-9)` to `var(--sp-5)`:

```css
.label {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  margin-bottom: var(--sp-5);   /* was var(--sp-9) */
  /* keep everything else the same */
}
```

- [ ] **Step 8: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 9: Commit**

```bash
git add components/sections/ components/ui/SectionLabel.module.css components/footer/Footer.module.css
git commit -m "fix: section spacing, typography, borders, process badge style"
```

---

## Task 3: AnimateInView + SplitHeading components

**Files:**
- Create: `components/ui/AnimateInView.tsx`
- Create: `components/ui/SplitHeading.tsx`

- [ ] **Step 1: Create AnimateInView.tsx**

```tsx
'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface AnimateInViewProps {
  children: React.ReactNode
  delay?: number
  className?: string
  variant?: 'fade' | 'tilt'
}

const fadeVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
}

const tiltVariants = {
  hidden: { opacity: 0, rotateX: 8, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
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
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 2: Create SplitHeading.tsx**

Used for all H2 section headings — animates word-by-word on scroll.

```tsx
'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
  children: string        // plain string only — no JSX children
  accentWords?: string[]  // words to wrap in .tv-accent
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
            className={accentWords.includes(word.replace(/[.,]/g, '')) ? 'tv-accent' : undefined}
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
          className={accentWords.includes(word.replace(/[.,]/g, '')) ? 'tv-accent' : undefined}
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
```

- [ ] **Step 3: Use SplitHeading in Services, Work, Process, ContactCTA**

In `components/sections/Services/Services.tsx`, replace the `<h2>` block:

```tsx
import SplitHeading from '@/components/ui/SplitHeading'

<SplitHeading
  id="services-heading"
  className={styles.heading}
  accentWords={['sharper.']}
>
  Everything you need to ship sharper.
</SplitHeading>
```

In `components/sections/Work/Work.tsx`, replace the `<h2>` block:

```tsx
import SplitHeading from '@/components/ui/SplitHeading'

<SplitHeading
  id="work-heading"
  className={styles.heading}
  accentWords={['brag']}
>
  Sites our clients actually brag about.
</SplitHeading>
```

In `components/sections/Process/Process.tsx`, replace the `<h2>` block:

```tsx
import SplitHeading from '@/components/ui/SplitHeading'

<SplitHeading
  id="process-heading"
  className={styles.heading}
  accentWords={['launch.']}
>
  A calm, deliberate path to launch.
</SplitHeading>
```

In `components/sections/ContactCTA/ContactCTA.tsx`, replace the `<h2>` block:

```tsx
import SplitHeading from '@/components/ui/SplitHeading'

<SplitHeading
  id="contact-heading"
  className={styles.heading}
  accentWords={['sharing.']}
>
  Let's build something worth sharing.
</SplitHeading>
```

- [ ] **Step 4: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 5: Commit**

```bash
git add components/ui/AnimateInView.tsx components/ui/SplitHeading.tsx components/sections/
git commit -m "feat: AnimateInView replaces RevealOnScroll; SplitHeading word-stagger on all H2s"
```

---

## Task 4: Custom cursor

**Files:**
- Create: `components/ui/Cursor.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create Cursor.tsx**

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [onCard, setOnCard] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const trailPos = useRef({ x: -100, y: -100 })
  const raf = useRef<number>(0)

  useEffect(() => {
    // Only activate on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    document.documentElement.classList.add('js-cursor')

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }

      const target = e.target as Element
      const isInteractive = target.closest('a, button, [data-cursor="pointer"]')
      const isCard = target.closest('.card, [data-cursor="card"]')
      setHovered(!!isInteractive)
      setOnCard(!!isCard)
    }

    window.addEventListener('mousemove', onMove)

    const loop = () => {
      const dot = dotRef.current
      const trail = trailRef.current
      if (dot && trail) {
        // Lerp main dot
        trailPos.current.x += (pos.current.x - trailPos.current.x) * 0.08
        trailPos.current.y += (pos.current.y - trailPos.current.y) * 0.08

        dot.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`
        trail.style.transform = `translate(${trailPos.current.x - 2}px, ${trailPos.current.y - 2}px)`
      }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)

    return () => {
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
```

- [ ] **Step 2: Add Cursor to layout.tsx**

In `app/layout.tsx`, add the import and render it inside `<body>`:

```tsx
import Cursor from '@/components/ui/Cursor'

// Inside RootLayout, change body to:
<body>
  <Cursor />
  {children}
</body>
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add components/ui/Cursor.tsx app/layout.tsx
git commit -m "feat: custom cursor with lerp smoothing and hover states"
```

---

## Task 5: Nav — entrance animation + mobile stagger + underline draw

**Files:**
- Modify: `components/nav/Nav.tsx`
- Modify: `components/nav/Nav.module.css`

- [ ] **Step 1: Update Nav.tsx with entrance animation and mobile stagger**

Replace the full file:

```tsx
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '@/components/ui/Logo'
import Button from '@/components/ui/Button'
import styles from './Nav.module.css'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Journal', href: '/journal' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        className={[styles.nav, scrolled ? styles.scrolled : ''].join(' ')}
        role="banner"
        initial={{ y: '-100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Logo variant="nav" />

        <nav aria-label="Main navigation">
          <ul className={styles.links}>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <Link href={href} className={styles.link}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.right}>
          <Button href="#contact" variant="primary" arrow hoverText="Let's talk">
            Start a project
          </Button>
          <button
            className={styles.menuBtn}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile overlay with staggered links */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_LINKS.map(({ label, href }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={href} className={styles.mobileLink} onClick={closeMenu}>
                  {label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, delay: NAV_LINKS.length * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button href="#contact" variant="primary" arrow onClick={closeMenu}>
                Start a project
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

Note: `hoverText` is a new prop on Button — implement in Task 6.

- [ ] **Step 2: Update Nav.module.css — underline draw + remove mobileMenu.open class (AnimatePresence handles it)**

Replace `.link:hover` and `.link.active` block, and update `.mobileMenu`:

```css
/* Replace the existing .link hover block */
.link {
  font-family: var(--font-sans);
  font-size: var(--fs-sm);
  color: var(--fg-muted);
  text-decoration: none;
  padding-bottom: 2px;
  position: relative;
  transition: color var(--dur-fast) var(--ease-out);
}

.link::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--accent);
  transition: width 0.3s ease;
}

.link:hover,
.link.active {
  color: var(--fg);
}

.link:hover::after,
.link.active::after {
  width: 100%;
}

/* Remove border-bottom and box-shadow from old .link:hover — they're replaced */

/* mobileMenu — remove .open class, AnimatePresence handles visibility */
.mobileMenu {
  display: flex;   /* always flex now, AnimatePresence mounts/unmounts */
  position: fixed;
  inset: 0;
  background: rgba(10, 10, 11, 0.97);
  backdrop-filter: blur(16px);
  z-index: 99;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sp-7);
}
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: one error about `hoverText` prop on Button — this is expected, will be fixed in Task 6.

- [ ] **Step 4: Commit**

```bash
git add components/nav/Nav.tsx components/nav/Nav.module.css
git commit -m "feat: nav entrance animation, mobile stagger, underline draw"
```

---

## Task 6: Button — magnetic effect + label swap + sweep hover

**Files:**
- Modify: `components/ui/Button.tsx`
- Modify: `components/ui/Button.module.css`

- [ ] **Step 1: Update Button.tsx**

Replace the full file:

```tsx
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
        x.set(dx * 0.25)
        y.set(dy * 0.25)
      }
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    const cls = [styles.btn, styles[variant as Variant], className].filter(Boolean).join(' ')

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
          <Link href={href} className={[cls, hoverText ? styles.hasHover : ''].filter(Boolean).join(' ')}>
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
          className={[cls, hoverText ? styles.hasHover : ''].filter(Boolean).join(' ')}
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
```

- [ ] **Step 2: Update Button.module.css**

Replace the full file:

```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  font-family: var(--font-display);
  font-size: var(--fs-base);
  font-weight: var(--fw-semi);
  padding: var(--sp-5) var(--sp-7);
  border-radius: var(--r-sm);
  border: none;
  cursor: pointer;
  text-decoration: none;
  line-height: 1;
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  transition:
    background var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out);
}

/* Sweep hover pseudo-element */
.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--accent);
  opacity: 0.12;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--dur-base) var(--ease-out);
  pointer-events: none;
}

.btn:hover::before {
  transform: scaleX(1);
}

/* Label swap layout */
.inner {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
}

.defaultLabel {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.hoverLabel {
  position: absolute;
  inset: 0;
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  white-space: nowrap;
}

.hasHover:hover .defaultLabel {
  opacity: 0;
  transform: translateY(-6px);
}

.hasHover:hover .hoverLabel {
  opacity: 1;
  transform: translateY(0);
}

.arrow {
  display: inline-block;
  transition: transform var(--dur-fast) var(--ease-out);
}

.btn:hover .arrow {
  transform: translateX(3px);
}

.primary {
  background: var(--accent);
  color: var(--fg-inverse);
}

.primary:hover {
  background: var(--accent-hover);
}

.primary:active {
  background: var(--accent-press);
}

.ghost {
  background: transparent;
  color: var(--fg-muted);
  border: 1px solid var(--border);
}

.ghost:hover {
  color: var(--fg);
  border-color: var(--accent);
  box-shadow: inset 0 0 12px var(--accent-wash);
}
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add components/ui/Button.tsx components/ui/Button.module.css
git commit -m "feat: magnetic buttons, label swap on hover, sweep hover effect"
```

---

## Task 7: Card + WorkTile — 3D tilt on hover

**Files:**
- Modify: `components/ui/Card.tsx`
- Modify: `components/ui/Card.module.css`
- Modify: `components/sections/Work/WorkTile.tsx`
- Modify: `components/sections/Work/WorkTile.module.css`

- [ ] **Step 1: Add tilt logic to Card.tsx**

Replace full file:

```tsx
'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import styles from './Card.module.css'

interface CardProps {
  index: number
  total: number
  rune: string
  title: string
  description: string
  tags: string[]
}

export default function Card({ index, total, rune, title, description, tags }: CardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const idx = String(index).padStart(2, '0')
  const tot = String(total).padStart(2, '0')

  return (
    <motion.div
      ref={ref}
      className={styles.card}
      data-cursor="card"
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <span className={styles.rune} aria-hidden="true">{rune}</span>
      <div className={styles.index}>{idx} / {tot}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>
      <div className={styles.tags}>
        {tags.map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>
      <div className={styles.footer}>
        <span className={styles.explore}>Explore</span>
        <span className={styles.arrow} aria-hidden="true">↗</span>
      </div>
    </motion.div>
  )
}
```

- [ ] **Step 2: Update WorkTile.tsx with tilt**

Replace full file:

```tsx
'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { WorkItem } from '@/lib/sanity'
import styles from './WorkTile.module.css'

interface WorkTileProps {
  item: WorkItem
}

export default function WorkTile({ item }: WorkTileProps) {
  const ref = useRef<HTMLElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.article
      ref={ref}
      className={styles.tile}
      data-cursor="card"
      aria-label={item.title}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className={[styles.art, item.featured ? styles.featured : styles.stacked].join(' ')}>
        <div className={[styles.glow, styles[item.accentColor]].join(' ')} aria-hidden="true" />
        <div className={styles.grid} aria-hidden="true" />
        <div className={styles.inset} aria-hidden="true" />
        <div className={styles.ticks} aria-hidden="true">
          <span>{item.title}</span>
          <span>{item.year}</span>
        </div>
        <div className={styles.band}>
          <div>
            <div className={styles.category}>{item.category}</div>
          </div>
          <div className={[styles.stat, styles[item.accentColor]].join(' ')}>
            {item.stat}
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add components/ui/Card.tsx components/sections/Work/WorkTile.tsx
git commit -m "feat: 3D tilt on card and work tile hover"
```

---

## Task 8: SectionLabel — SVG hairline with draw animation

**Files:**
- Modify: `components/ui/SectionLabel.tsx`
- Modify: `components/ui/SectionLabel.module.css`

- [ ] **Step 1: Update SectionLabel.tsx**

Replace full file:

```tsx
'use client'

import { motion } from 'framer-motion'
import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  num: string
  label: string
  context: string
}

export default function SectionLabel({ num, label, context }: SectionLabelProps) {
  return (
    <div className={styles.label}>
      <span className={styles.num}>{num}</span>
      <span className={styles.sep}>·</span>
      <span className={styles.name}>{label}</span>
      <span className={styles.sep}>·</span>
      <svg
        className={styles.hairlineSvg}
        width="48"
        height="1"
        viewBox="0 0 48 1"
        fill="none"
        aria-hidden="true"
      >
        <motion.line
          x1="0" y1="0.5" x2="48" y2="0.5"
          stroke="var(--border)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.2 }}
        />
      </svg>
      <span className={styles.ctx}>{context}</span>
    </div>
  )
}
```

- [ ] **Step 2: Update SectionLabel.module.css**

Add `.hairlineSvg` and remove `.hairline`:

```css
.hairlineSvg {
  display: block;
  flex-shrink: 0;
}

/* Remove the old .hairline rule entirely */
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add components/ui/SectionLabel.tsx components/ui/SectionLabel.module.css
git commit -m "feat: SectionLabel hairline draws in on scroll (SVG stroke animation)"
```

---

## Task 9: RuneMedallion — hover glow + rotation

**Files:**
- Modify: `components/ui/RuneMedallion.module.css`

- [ ] **Step 1: Update RuneMedallion.module.css**

Add hover styles to the existing `.medallion` and `.rune` rules:

```css
.medallion {
  /* keep existing styles, add: */
  transition:
    box-shadow var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out);
}

.medallion:hover {
  box-shadow: 0 0 20px rgba(124, 255, 178, 0.35), inset 0 0 12px rgba(124, 255, 178, 0.1);
  border-color: var(--accent);
}

.medallion:hover .rune {
  color: var(--accent);
  animation: runeRotate 10s ease-in-out forwards;
}

@keyframes runeRotate {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
```

- [ ] **Step 2: Commit**

```bash
git add components/ui/RuneMedallion.module.css
git commit -m "feat: rune medallion glow and rotation on hover"
```

---

## Task 10: Hero — HeroHeading + HeroTrustBar client components

**Files:**
- Create: `components/sections/Hero/HeroHeading.tsx`
- Create: `components/sections/Hero/HeroTrustBar.tsx`
- Modify: `components/sections/Hero/Hero.tsx`
- Modify: `components/sections/Hero/Hero.module.css`

- [ ] **Step 1: Create HeroHeading.tsx**

```tsx
'use client'

import { motion, useReducedMotion } from 'framer-motion'
import styles from './Hero.module.css'

interface HeroHeadingProps {
  id: string
}

const words = ['Build', 'websites', 'that']
const accentWord = 'rank'
const rest = [',', 'convert,', 'and', 'stand', 'the', 'test.']

export default function HeroHeading({ id }: HeroHeadingProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <h1 id={id} className={styles.h1}>
        Build websites that <span className="tv-accent">rank</span>, convert, and stand the test.
      </h1>
    )
  }

  const allWords = [
    ...words.map((w) => ({ text: w, accent: false })),
    { text: accentWord, accent: true },
    ...rest.map((w) => ({ text: w, accent: false })),
  ]

  return (
    <h1 id={id} className={styles.h1}>
      {allWords.map((word, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: word.text === ',' ? '0' : '0.25em' }}
          className={word.accent ? 'tv-accent' : undefined}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.6 + i * 0.08,
          }}
        >
          {word.text}
        </motion.span>
      ))}
    </h1>
  )
}
```

- [ ] **Step 2: Create HeroTrustBar.tsx**

```tsx
'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import styles from './Hero.module.css'

function CountUp({ to, duration = 1.2 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    if (prefersReduced) { setCount(to); return }
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / (duration * 1000), 1)
      setCount(Math.floor(progress * to))
      if (progress < 1) requestAnimationFrame(step)
      else setCount(to)
    }
    requestAnimationFrame(step)
  }, [inView, to, duration, prefersReduced])

  return <span ref={ref}>{count}</span>
}

const TRUST = [
  { num: '16', suffix: ' yr', sub: 'Combined craft', isCount: true },
  { num: 'Boutique', suffix: '', sub: 'Studio practice', isCount: false },
  { num: 'Next.js', suffix: '', sub: 'App Router stack', isCount: false },
  { num: 'Vernon, BC', suffix: '', sub: 'Canada', isCount: false },
]

export default function HeroTrustBar() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className={styles.trustBar} role="list" aria-label="Key credentials">
      {TRUST.map(({ num, suffix, sub, isCount }) => (
        <div key={sub} className={styles.trustCell} role="listitem">
          <div className={styles.trustNum}>
            {isCount ? (
              <motion.span
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.3 }}
              >
                <CountUp to={parseInt(num)} />{suffix}
              </motion.span>
            ) : (
              <motion.span
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {num}
              </motion.span>
            )}
          </div>
          <div className={styles.trustSub}>{sub}</div>
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 3: Update Hero.tsx to use new client components**

Replace full file:

```tsx
import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'
import HeroHeading from './HeroHeading'
import HeroTrustBar from './HeroTrustBar'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.glowGreen} aria-hidden="true" />
      <div className={styles.glowEmber} aria-hidden="true" />

      <div className={styles.inner}>
        <motion.p
          className={styles.metaRow}
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        >
          <span>TV · 2026 / R.07</span>
          <span aria-hidden="true">|</span>
          <span className={styles.pulseDotWrapper} data-tooltip="Currently accepting new clients">
            <span className={styles.pulseDot} aria-hidden="true" />
            {' '}Accepting Q3 projects
          </span>
          <span aria-hidden="true">|</span>
          <span>Canada<span className={styles.terminalCursor} aria-hidden="true">_</span></span>
        </motion.p>

        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Web, forged to ship
        </motion.p>

        <HeroHeading id="hero-heading" />

        <div className={styles.leadRow}>
          <motion.p
            className={styles.lead}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 1.6 }}
          >
            We turn outdated websites into fast, conversion-ready platforms — built with
            Next.js, engineered for search, and shipped with craft.
          </motion.p>
          <motion.div
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 1.8 }}
          >
            <Button href="#contact" variant="primary" hoverText="Let's talk">Start a project</Button>
            <Button href="#work" variant="ghost">View our work</Button>
          </motion.div>
        </div>

        <div className={styles.divider} />

        <HeroTrustBar />
      </div>
    </section>
  )
}
```

Note: Add `'use client'` at the top of `Hero.tsx`. Hero has no server-side data fetching (work items are fetched in `page.tsx`), so making it a client component is safe and avoids RSC/Framer Motion compatibility issues.

- [ ] **Step 4: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors. If `motion` in a server component causes errors, extract animated elements to `HeroEntrance.tsx` with `'use client'` and import it.

- [ ] **Step 5: Commit**

```bash
git add components/sections/Hero/
git commit -m "feat: hero word-split H1, trust bar counter, meta row entrance, terminal cursor"
```

---

## Task 11: Process — connector draw + AnimateInView

**Files:**
- Modify: `components/sections/Process/Process.tsx`

- [ ] **Step 1: Update Process.tsx**

Replace full file:

```tsx
'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import RuneMedallion from '@/components/ui/RuneMedallion'
import AnimateInView from '@/components/ui/AnimateInView'
import styles from './Process.module.css'

const STEPS = [
  { rune: 'ᚨ', title: 'Signal', desc: 'Audit + 12-week map', duration: '1 week', active: true },
  { rune: 'ᛞ', title: 'Design', desc: 'Visual system + prototypes', duration: '2–3 weeks', active: false },
  { rune: 'ᛏ', title: 'Forge', desc: 'Next.js build + integrations', duration: '4–6 weeks', active: false },
  { rune: 'ᛃ', title: 'Harvest', desc: 'Launch + measurement', duration: 'Ongoing', active: false },
]

export default function Process() {
  const ribbonRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ribbonRef, { once: true, margin: '-80px' })

  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <div className={styles.inner}>
        <SectionLabel num="04" label="Process" context="From signal to harvest" />
        <h2 id="process-heading" className={styles.heading}>
          A calm, deliberate path to{' '}
          <span className="tv-accent">launch</span>.
        </h2>
        <div
          ref={ribbonRef}
          className={[styles.ribbon, inView ? styles.ribbonVisible : ''].join(' ')}
        >
          {STEPS.map((step, i) => (
            <AnimateInView key={step.title} delay={i * 0.12} className={styles.step}>
              <RuneMedallion rune={step.rune} step={i + 1} active={step.active} />
              <div className={styles.title}>{step.title}</div>
              <p className={styles.desc}>{step.desc}</p>
              <span className={styles.pill}>// {step.duration}</span>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Add connector draw CSS to Process.module.css**

Add to the existing file:

```css
/* Connector line draws in on scroll */
.ribbon::before {
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 1s 0.3s ease-in-out;
}

.ribbonVisible::before {
  transform: scaleX(1);
}
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add components/sections/Process/
git commit -m "feat: process connector draws in, AnimateInView, code-comment duration style"
```

---

## Task 12: Services + Work — switch to AnimateInView

**Files:**
- Modify: `components/sections/Services/Services.tsx`
- Modify: `components/sections/Work/Work.tsx`

- [ ] **Step 1: Update Services.tsx**

Replace `RevealOnScroll` import and usage:

```tsx
import SectionLabel from '@/components/ui/SectionLabel'
import Card from '@/components/ui/Card'
import AnimateInView from '@/components/ui/AnimateInView'
import styles from './Services.module.css'

// Inside the grid:
{SERVICES.map((s, i) => (
  <AnimateInView key={s.title} delay={i * 0.06}>
    <Card {...s} total={4} />
  </AnimateInView>
))}
```

- [ ] **Step 2: Update Work.tsx**

Replace full file:

```tsx
import SectionLabel from '@/components/ui/SectionLabel'
import WorkTile from './WorkTile'
import AnimateInView from '@/components/ui/AnimateInView'
import type { WorkItem } from '@/lib/sanity'
import styles from './Work.module.css'

interface WorkProps {
  items: WorkItem[]
}

export default function Work({ items }: WorkProps) {
  const featured = items.find((i) => i.featured)
  const secondary = items.filter((i) => !i.featured).slice(0, 2)

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={styles.inner}>
        <SectionLabel num="03" label="Selected Work" context="2025—2026" />
        <h2 id="work-heading" className={styles.heading}>
          Sites our clients actually{' '}
          <span className="tv-accent">brag about</span>.
        </h2>
        <div className={styles.grid} style={{ perspective: '1000px' }}>
          <AnimateInView variant="tilt">
            {featured && <WorkTile item={featured} />}
          </AnimateInView>
          <div className={styles.stacked}>
            {secondary.map((item, i) => (
              <AnimateInView key={item._id} delay={0.15 + i * 0.06} variant="tilt">
                <WorkTile item={item} />
              </AnimateInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add components/sections/Services/Services.tsx components/sections/Work/Work.tsx
git commit -m "feat: Services and Work use AnimateInView, Work tiles use 3D tilt reveal"
```

---

## Task 13: ContactCTA — success rune rotation

**Files:**
- Modify: `components/sections/ContactCTA/ContactCTA.tsx`

- [ ] **Step 1: Add success rune animation**

In `ContactCTA.tsx`, update the success state JSX. Find the success block and update the rune span:

```tsx
import { motion } from 'framer-motion'

// In the success block, replace the static rune:
<p className={styles.successHeading}>
  We&apos;ll be in touch inside 1 business day, {submittedName}.{' '}
  <motion.span
    aria-hidden="true"
    animate={{ rotate: 360 }}
    transition={{ duration: 1.2, ease: 'easeInOut' }}
    style={{ display: 'inline-block' }}
  >
    ᛉ
  </motion.span>
</p>
```

- [ ] **Step 2: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git add components/sections/ContactCTA/ContactCTA.tsx
git commit -m "feat: success rune rotates on contact form submit"
```

---

## Task 14: Footer — rune divider + FooterRune

**Files:**
- Create: `components/ui/FooterRune.tsx`
- Modify: `components/footer/Footer.tsx`
- Modify: `components/footer/Footer.module.css`

- [ ] **Step 1: Create FooterRune.tsx**

```tsx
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
```

- [ ] **Step 2: Update Footer.tsx**

Add the rune divider before `<footer>` content and replace the static `ᛉ` in tagline:

```tsx
import FooterRune from '@/components/ui/FooterRune'

// Add rune divider as first element inside footer (before .inner div):
<div className={styles.runeDivider} aria-hidden="true">
  <span className={styles.runeDividerLine} />
  <span className={styles.runeDividerGlyph}>ᛉ</span>
  <span className={styles.runeDividerLine} />
</div>

// In .bottom, replace static rune span:
<span className={styles.tagline}>
  <FooterRune /> Forge · Ship · Rank
</span>
```

- [ ] **Step 3: Add divider styles to Footer.module.css**

```css
.runeDivider {
  display: flex;
  align-items: center;
  gap: var(--sp-4);
  padding: 0 var(--sp-6);
  margin-bottom: 0;
}

.runeDividerLine {
  flex: 1;
  height: 1px;
  background: var(--border-strong);
}

.runeDividerGlyph {
  font-family: var(--font-display);
  font-size: var(--fs-lg);
  color: var(--accent);
  opacity: 0.6;
  flex-shrink: 0;
}
```

- [ ] **Step 4: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 5: Commit**

```bash
git add components/ui/FooterRune.tsx components/footer/Footer.tsx components/footer/Footer.module.css
git commit -m "feat: footer rune divider, animated rune glow loop in tagline"
```

---

## Task 15: Delete RevealOnScroll + final type check + build + deploy

**Files:**
- Delete: `components/ui/RevealOnScroll.tsx`

- [ ] **Step 1: Verify no remaining imports of RevealOnScroll**

```bash
grep -r "RevealOnScroll" C:/Users/PC/my-website/.worktrees/build/components/
```

Expected: no output (all usages replaced with AnimateInView in earlier tasks).

- [ ] **Step 2: Delete RevealOnScroll.tsx**

```bash
rm C:/Users/PC/my-website/.worktrees/build/components/ui/RevealOnScroll.tsx
```

- [ ] **Step 3: Run full TypeScript check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: 7 tests pass (Sanity helpers + contact API — no animation logic is unit-tested).

- [ ] **Step 5: Production build**

```bash
npm run build
```

Expected: build succeeds, all routes listed.

- [ ] **Step 6: Commit + deploy**

```bash
git add -A
git commit -m "feat: design enhancement — animations, visual fixes, human touch details"
npx vercel --prod
```

Expected: deployment URL printed, status READY.
