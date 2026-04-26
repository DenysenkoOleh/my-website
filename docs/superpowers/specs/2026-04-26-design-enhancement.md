# Techno Vikings — Design Enhancement Spec

**Date:** 2026-04-26
**Scope:** Animation system, visual fixes, human touch details
**Style:** Unchanged — dark cyberpunk/Norse, green neon, rune glyphs
**Stack:** Next.js 14 App Router, CSS Modules, Framer Motion, TypeScript

---

## Goal

Elevate the existing site from "AI-generated feeling" to production-ready agency quality. The visual identity (green neon, rune marks, dark palette) stays. We're adding animation personality, fixing small visual inconsistencies, and adding crafted details that signal human authorship.

---

## Layer 1 — Page Entrance Animations

Runs once on initial page load. All animations complete within 2.5s total. Gated by `prefers-reduced-motion`.

### Nav
- Enters from `y: -100%` to `y: 0`, `opacity: 0 → 1`, duration `0.6s`, ease `[0.22, 1, 0.36, 1]`
- Starts immediately (delay: 0)

### Hero meta row
- CSS-only: `clip-path: inset(0 100% 0 0)` animates to `inset(0 0% 0 0)` over `0.8s`
- Delay: `0.3s` (after nav starts)

### Hero H1
- `Hero.tsx` stays a server component. Extract `HeroHeading.tsx` as a `'use client'` child component that receives the H1 text as a prop and handles the word split
- Split into words via JS (Framer Motion `motion.span` per word)
- Each word: `opacity: 0, y: 20px → opacity: 1, y: 0`
- Stagger: `0.08s` per word
- Duration per word: `0.6s`, ease `[0.22, 1, 0.36, 1]`
- Starts: `0.6s` after page load

### Hero lead paragraph
- `opacity: 0, y: 12px → opacity: 1, y: 0`
- Delay: after last word + `0.1s`
- Duration: `0.7s`

### Hero CTAs
- Both buttons: slide up together, `0.1s` after lead
- `opacity: 0, y: 8px → opacity: 1, y: 0`, duration `0.5s`

### Trust bar
- Numbers count up from 0 to final value when trust bar enters viewport
- Text values ("Boutique", "Next.js", "Vernon, BC") fade in simultaneously
- Counter duration: `1.2s`, ease: `easeOut`
- Uses `useInView` + `useMotionValue` + `useTransform`
- `"16 yr"` — the number `16` counts up, then `" yr"` suffix appended as a static string after the number span
- Other text slots ("Boutique", "Next.js", "Vernon, BC") just fade in — no counting
- Trust bar extracted into `HeroTrustBar.tsx` `'use client'` component

---

## Layer 2 — Scroll Reveals (replaces RevealOnScroll)

New component: `AnimateInView` — replaces `RevealOnScroll` everywhere.

### Section headings
- Word-by-word stagger (same split technique as hero H1)
- Stagger: `0.06s`, duration: `0.5s` per word
- Trigger: `viewport { once: true, margin: '-80px' }`

### Cards (Services)
- Stagger: `0.06s` between cards (down from `0.1s`)
- `opacity: 0, y: 24px → opacity: 1, y: 0`

### Work tiles
- `opacity: 0, rotateX: 8deg, y: 20px → opacity: 1, rotateX: 0deg, y: 0`
- `perspective: 1000px` on parent
- Duration: `0.8s`

### Process connector line
- `::before` pseudo-element: `transform: scaleX(0) → scaleX(1)`, `transform-origin: left`
- Triggered by `IntersectionObserver` on the `.ribbon` element
- Duration: `1s`, delay: `0.3s`, ease: `easeInOut`
- Implemented via a CSS class toggled by a `'use client'` wrapper component

### Process steps
- Stagger: `0.12s` per step (unchanged — already correct)

---

## Layer 3 — Micro-interactions

### Custom cursor
**Component:** `components/ui/Cursor.tsx` — `'use client'`, rendered in `app/layout.tsx` above `{children}`

Behaviour:
- Hides default cursor site-wide via `cursor: none` on `html` (applied in `globals.css`, only when `js-cursor` class is present on `<html>` — JS adds the class on mount so SSR doesn't break)
- Small dot: `8px` × `8px`, `background: var(--accent)`, `border-radius: 50%`, `position: fixed`, `pointer-events: none`, `z-index: 9999`
- Moves via `lerp` smoothing: actual position tracks `requestAnimationFrame` toward mouse at rate `0.15` — gives 1–2 frame lag that reads as weight
- Trail: a second dot at `4px`, follows at rate `0.08`, `opacity: 0.4`
- Hover state (on `a`, `button`, `[data-cursor="pointer"]`): dot scales to `36px` ring (`background: transparent`, `border: 1px solid var(--accent)`), `opacity: 0.6`
- On hero H1: cursor type changes to `text` (skip custom dot, restore default)
- On `.card`: dot shows small `↗` text label centered inside the ring
- Hidden on touch devices (`pointer: coarse` media query — don't add class)

### Magnetic buttons
**Applied to:** All `variant="primary"` Button instances

Behaviour:
- On `mousemove` within `100px` of button center: button translates `x` and `y` by up to `±12px` (proportional to distance)
- On `mouseleave`: springs back to `0, 0` with `spring({ stiffness: 150, damping: 15 })`
- Implemented in `Button.tsx` via `useRef` + Framer Motion `useMotionValue` + `useSpring`
- Only active on non-touch devices

### Card 3D tilt
**Applied to:** `Card.tsx`, `WorkTile.tsx`

Behaviour:
- On `mousemove` over card: `rotateX` and `rotateY` ±6° proportional to cursor position within card bounds
- `perspective: 800px` on card wrapper
- `transition: transform 0.1s` on move, `0.4s spring` on leave
- Implemented via `onMouseMove` handler in each card component

### Nav link underline draw
**Current:** `border-bottom` color change
**New:** `::after` pseudo-element, `width: 0 → 100%` on hover, `background: var(--accent)`, `height: 1px`, `transition: width 0.3s ease`
- CSS-only, no JS

### Button hover sweep
**Current:** background color change
**New:** `::before` pseudo-element with `var(--accent)` at `0.15` opacity, `transform: scaleX(0) → scaleX(1)` from left on hover
- Applied in `Button.module.css`
- Works alongside existing color transition (color change stays)

### Button label swap on CTA
**Applied to:** Nav "Start a project" button and Hero primary CTA only

Behaviour:
- On hover: "Start a project" crossfades to "Let's talk →"
- Two `<span>` elements absolutely positioned, one fades out while other fades in
- Duration: `0.2s`
- Implemented via `data-hover-text` prop on Button + CSS

### Rune medallion hover
**Applied to:** `RuneMedallion.tsx`

Behaviour:
- On hover: `--accent` glow brightens (`box-shadow` increases), rune character slowly rotates `360deg` over `10s` (not loop, single rotation)
- CSS `transition` + `animation` on `:hover`

### Form input focus
**Current:** `border-bottom-color` change
**New:** `::after` pseudo-element beneath input, `width: 0 → 100%` on focus, `background: var(--accent)`, `height: 1px`
- CSS-only

### Contact success rune rotation
- `.successHeading` contains `<span aria-hidden>ᛉ</span>`
- On success state mount: Framer Motion `animate={{ rotate: 360 }}`, `duration: 1.2s`, `ease: easeInOut`, runs once

---

## Visual Fixes

### Typography
| Element | Current | New |
|---|---|---|
| H1 line-height | `0.95` | `0.92` |
| H1 letter-spacing | `-0.045em` | `-0.04em` |
| Section headings font-size | `var(--fs-3xl)` = 44px fixed | `clamp(36px, 4vw, 52px)` |
| Trust bar label font-size | `var(--fs-xs)` = 11px | `var(--fs-sm)` = 13px |
| Logo letter-spacing | `0.10em` | `0.08em` |
| Footer tagline font-size | `var(--fs-xs)` | `var(--fs-sm)` |

### Spacing
| Element | Current | New |
|---|---|---|
| Inner section padding (Services, Work, Process) | `var(--sp-12)` = 192px | `var(--sp-10)` = 96px |
| ContactCTA padding | `var(--sp-12)` = 192px | `var(--sp-9)` = 64px |
| Card grid gap | `20px` | `16px` |
| SectionLabel margin-bottom | `var(--sp-9)` = 64px | `var(--sp-5)` = 16px |
| Section scroll-margin-top | `80px` | `72px` |
| Process connector `top` | `44px` | `40px` |

### Texture
- `body::after`: `position: fixed`, `inset: 0`, `pointer-events: none`, `z-index: 9999`, `opacity: 0.03`
- Background: inline SVG `feTurbulence` noise (`baseFrequency: 0.65`, `numOctaves: 3`)
- No external request, no performance cost

### Section separation
- Work section and Footer: add `border-top: 1px solid var(--border-strong)` to visually separate from adjacent sections
- Hero glow blobs: `blur(120px) → blur(160px)`, opacity `0.12 → 0.09` and `0.10 → 0.07`

### Small fixes
- Process connector: `top: 44px → 40px`
- `scroll-margin-top: 80px → 72px` on `section[id]`
- Mobile menu links: staggered slide-in animation (currently no transition)

---

## Human Touch Details

### Hero meta row terminal cursor
- Append `<span class="cursor">_</span>` after "Canada" in the meta row
- CSS: `animation: blink 1s step-end infinite` alternating `opacity: 1 / 0`
- Gives terminal/command-line feel

### Hover tooltip on pulse dot
- Wrap `pulseDot` in a `<span>` with `data-tooltip="Currently accepting new clients"`
- CSS tooltip: `::after` pseudo-element, appears on hover, `font-family: var(--font-mono)`, `font-size: 11px`

### SectionLabel hairline as drawn SVG
- Replace CSS `hairline` span (current: just a border) with an inline SVG `<line>` element
- On scroll-reveal: `stroke-dashoffset` animates from full length to `0` (line draws in)
- Length: `48px`, `stroke: var(--border)`, `stroke-width: 1`

### Footer rune glow pass
- `ᛉ` in footer tagline: Framer Motion `animate` loop
- Every `8s`: `textShadow` pulses from `0 0 8px rgba(124,255,178,0.3)` to `0 0 20px rgba(124,255,178,0.8)` and back
- Duration of each pass: `1.5s`
- Implemented as `FooterRune.tsx` client component

### Footer rune divider
- Between ContactCTA and Footer sections: a `<div>` with centered `ᛉ` rune flanked by hairlines
- `display: flex`, `align-items: center`, `gap: var(--sp-4)`
- Left and right: `<span style="flex: 1; height: 1px; background: var(--border-strong)" />`
- Lives in `Footer.tsx` as the first element before the inner content

### Process step duration badges
- Current: `.pill` class — monospace text with `background: var(--accent-wash)`, `border-radius: var(--r-pill)`
- New: remove pill, replace with plain monospace text with `color: var(--accent)` and a `//` prefix
- Example: `// 1 week` — reads as a code comment, more technical and less "UI library"

### Mobile menu link stagger
- Each link: `opacity: 0, x: -20px → opacity: 1, x: 0` on menu open
- Stagger: `0.05s` per link, `duration: 0.3s`
- Close: reverse, faster (`0.15s` total)

---

## Files Changed

| File | Change |
|---|---|
| `components/ui/Cursor.tsx` | NEW — custom cursor component |
| `components/ui/AnimateInView.tsx` | NEW — replaces RevealOnScroll |
| `components/ui/FooterRune.tsx` | NEW — animated rune for footer |
| `components/ui/RevealOnScroll.tsx` | REMOVE — replaced by AnimateInView |
| `components/sections/Hero/HeroHeading.tsx` | NEW — client component for word-split H1 animation |
| `components/sections/Hero/HeroTrustBar.tsx` | NEW — client component for counting trust bar |
| `components/ui/Button.tsx` | Magnetic effect, label swap, sweep hover |
| `components/ui/Button.module.css` | Sweep pseudo-element, label swap styles |
| `components/ui/Card.tsx` | 3D tilt on hover |
| `components/ui/Card.module.css` | Perspective, tilt transition |
| `components/ui/SectionLabel.tsx` | SVG hairline instead of CSS span |
| `components/ui/SectionLabel.module.css` | SVG styles |
| `components/ui/RuneMedallion.module.css` | Hover glow + rotation |
| `components/ui/Logo.module.css` | Letter-spacing fix |
| `components/nav/Nav.tsx` | Entrance animation, mobile menu stagger, label swap on CTA |
| `components/nav/Nav.module.css` | Underline draw animation |
| `components/sections/Hero/Hero.tsx` | Word-split H1, trust counter, meta cursor, pulse tooltip |
| `components/sections/Hero/Hero.module.css` | Spacing, glow blur, terminal cursor |
| `components/sections/Services/Services.module.css` | Padding fix |
| `components/sections/Work/Work.tsx` | Perspective on grid, 3D reveal |
| `components/sections/Work/Work.module.css` | Padding fix, border-top |
| `components/sections/Process/Process.tsx` | Connector draw trigger |
| `components/sections/Process/Process.module.css` | Connector fix, padding, badge style |
| `components/sections/ContactCTA/ContactCTA.tsx` | Success rune rotation, input focus |
| `components/sections/ContactCTA/ContactCTA.module.css` | Padding fix, input focus pseudo |
| `components/footer/Footer.tsx` | Rune divider, FooterRune component |
| `components/footer/Footer.module.css` | Border-top, tagline size |
| `app/layout.tsx` | Add `<Cursor />` component |
| `styles/globals.css` | Noise texture, cursor:none class, scroll-margin fix |

---

## Out of Scope

- No changes to color palette, font choices, or section order
- No new sections or routes
- No Sanity schema changes
- No changes to the contact API or SEO files added in the previous session
