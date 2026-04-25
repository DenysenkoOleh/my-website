# Techno Vikings — Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy the full Techno Vikings marketing site — sticky nav, five homepage sections (Hero, Services, Work, Process, ContactCTA), Footer, Journal routes, Sanity CMS, contact API via Resend, and Framer Motion scroll reveals — on Vercel with ISR.

**Architecture:** Next.js 14 App Router, static generation with `revalidate: 60` for Sanity-driven content, CSS Modules + CSS custom properties (provided token system), `next/font/local` for self-hosted variable fonts, Framer Motion `whileInView` gated by `prefers-reduced-motion`, Resend for contact form email delivery.

**Tech Stack:** Next.js 14, TypeScript, CSS Modules, Framer Motion, Sanity v3 (`next-sanity`), Resend, Lucide React, Vitest + @testing-library/react (API route + Sanity helpers only), Vercel.

---

## File Map

```
app/
  layout.tsx                  root layout — fonts, globals, JSON-LD, metadata
  page.tsx                    homepage — assembles all sections
  opengraph-image.tsx         @vercel/og OG image route
  journal/
    page.tsx                  journal index
    [slug]/page.tsx           journal post (Portable Text)
  studio/
    [[...tool]]/page.tsx      embedded Sanity Studio
  api/
    contact/
      route.ts                POST — validate, send via Resend
      route.test.ts           Vitest unit tests

components/
  ui/
    Button.tsx                primary | ghost variants
    Button.module.css
    SectionLabel.tsx          "01 · Label · ——— · Context" header
    SectionLabel.module.css
    Card.tsx                  services card
    Card.module.css
    Logo.tsx                  nav mark (ᛉ rune) + wordmark variant
    Logo.module.css
    RuneMedallion.tsx         process step medallion
    RuneMedallion.module.css
  nav/
    Nav.tsx                   sticky nav with scroll blur
    Nav.module.css
  sections/
    Hero/
      Hero.tsx
      Hero.module.css
    Services/
      Services.tsx
      Services.module.css
    Work/
      Work.tsx
      Work.module.css
      WorkTile.tsx            single work tile (art + meta)
      WorkTile.module.css
    Process/
      Process.tsx
      Process.module.css
    ContactCTA/
      ContactCTA.tsx          form + success state
      ContactCTA.module.css
  footer/
    Footer.tsx
    Footer.module.css

lib/
  fonts.ts                    next/font/local declarations
  sanity.ts                   Sanity client + typed fetch helpers
  sanity.test.ts              Vitest unit tests for fetch helpers

sanity/
  sanity.config.ts
  schemas/
    workItem.ts
    journalPost.ts

styles/
  globals.css                 @import token CSS + resets + font var overrides
  colors_and_type.css         token system — move here from public/styles/, do not edit

public/
  fonts/                      already placed
  brand/                      already placed
  (og.png auto-generated)
```

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `app/`, etc. (via `create-next-app`)
- Modify: `.gitignore` — add `.superpowers/` and `.env.local`
- Create: `.env.local` (template)
- Delete: `app/globals.css`, `app/page.tsx`, `app/layout.tsx` created by scaffold (we replace these in Task 2)

- [ ] **Step 1: Scaffold into the existing directory**

```bash
cd C:/Users/PC/my-website
npx create-next-app@latest . --typescript --app --no-tailwind --no-src-dir --import-alias "@/*" --no-git --yes
```

Expected: Next.js 14 scaffold created. Accept all prompts with `--yes`.

- [ ] **Step 2: Install additional dependencies**

```bash
npm install framer-motion lucide-react next-sanity @sanity/vision sanity resend
npm install --save-dev vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom
```

- [ ] **Step 3: Add vitest config**

Create `vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
  },
  resolve: {
    alias: { '@': resolve(__dirname, '.') },
  },
})
```

Create `vitest.setup.ts`:

```ts
import '@testing-library/jest-dom'
```

- [ ] **Step 4: Add test script to package.json**

In `package.json`, add to `"scripts"`:
```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 5: Add .gitignore entries**

Open `.gitignore` and append:
```
.superpowers/
.env.local
```

- [ ] **Step 6: Create .env.local template**

Create `.env.local`:
```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_read_token_here
RESEND_API_KEY=your_resend_api_key_here
```

- [ ] **Step 7: Delete scaffold placeholders we'll replace**

```bash
rm app/globals.css app/page.tsx app/layout.tsx public/next.svg public/vercel.svg
```

- [ ] **Step 8: Git init + first commit**

```bash
git init
git add .
git commit -m "chore: scaffold Next.js 14 project"
```

Expected: initial commit with scaffold files.

---

## Task 2: Design system — fonts, CSS tokens, globals

**Files:**
- Move: `public/styles/colors_and_type.css` → `styles/colors_and_type.css`
- Create: `styles/globals.css`
- Create: `lib/fonts.ts`
- Create: `app/layout.tsx`

- [ ] **Step 1: Move the token CSS file**

```bash
mkdir -p styles
mv public/styles/colors_and_type.css styles/colors_and_type.css
rmdir public/styles 2>/dev/null || true
```

- [ ] **Step 2: Create `lib/fonts.ts`**

```ts
import localFont from 'next/font/local'

export const spaceGrotesk = localFont({
  src: '../public/fonts/Space_Grotesk/SpaceGrotesk-VariableFont_wght.ttf',
  weight: '300 700',
  style: 'normal',
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const inter = localFont({
  src: [
    {
      path: '../public/fonts/Inter/Inter-VariableFont_opsz,wght.ttf',
      weight: '100 900',
      style: 'normal',
    },
    {
      path: '../public/fonts/Inter/Inter-Italic-VariableFont_opsz,wght.ttf',
      weight: '100 900',
      style: 'italic',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
})
```

Note: paths are relative to `lib/fonts.ts`. The comma in `opsz,wght` is the real filename — preserve it exactly.

- [ ] **Step 3: Create `styles/globals.css`**

```css
@import './colors_and_type.css';
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');

/* Override font-family vars with next/font scoped names.
   --font-space-grotesk and --font-inter are injected by next/font
   onto <html> via the .variable class. */
:root {
  --font-display: var(--font-space-grotesk), 'Space Grotesk', ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;
}

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-height: 100vh;
}

/* Accent text with glow — used on one word per heading */
.tv-accent {
  color: var(--accent);
  text-shadow: 0 0 20px rgba(124, 255, 178, 0.5);
}

/* HUD grid overlay — applied to dark sections */
.tv-grid-bg {
  background-image:
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%);
  mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%);
}

/* Global focus ring */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: var(--r-xs);
}

/* Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Section container */
.tv-section {
  padding: var(--sp-12) 0;
}

.tv-container {
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 var(--sp-6);
}
```

- [ ] **Step 4: Create `app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import { spaceGrotesk, inter } from '@/lib/fonts'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Techno Vikings — Forge · Ship · Rank',
  description:
    "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
  metadataBase: new URL('https://thetechnovikings.com'),
  openGraph: {
    title: 'Techno Vikings — Forge · Ship · Rank',
    description:
      "Canada's web agency. Modern redesigns, SEO-engineered Next.js builds, and AI chatbots.",
    url: 'https://thetechnovikings.com',
    siteName: 'Techno Vikings',
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Techno Vikings — Forge · Ship · Rank',
  },
  alternates: { canonical: 'https://thetechnovikings.com' },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Techno Vikings',
  url: 'https://thetechnovikings.com',
  logo: 'https://thetechnovikings.com/brand/logo-wordmark.png',
  email: 'oleh@thetechnovikings.com',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'CA',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 5: Create a stub `app/page.tsx` to verify the app runs**

```tsx
export default function Home() {
  return <main style={{ padding: '2rem', color: 'white' }}>Techno Vikings — coming soon</main>
}
```

- [ ] **Step 6: Run dev server and verify**

```bash
npm run dev
```

Open http://localhost:3000. Expected: dark background (`#0A0A0B`), white text "Techno Vikings — coming soon", no console errors about fonts.

- [ ] **Step 7: Commit**

```bash
git add styles/ lib/fonts.ts app/layout.tsx app/page.tsx
git commit -m "feat: design system — token CSS, self-hosted fonts, globals"
```

---

## Task 3: Button component

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/ui/Button.module.css`

- [ ] **Step 1: Create `components/ui/Button.module.css`**

```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  font-family: var(--font-display);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semi);
  padding: var(--sp-4) var(--sp-6);
  border-radius: var(--r-sm);
  border: none;
  cursor: pointer;
  text-decoration: none;
  line-height: 1;
  white-space: nowrap;
  transition:
    background var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out);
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

- [ ] **Step 2: Create `components/ui/Button.tsx`**

```tsx
import { forwardRef } from 'react'
import Link from 'next/link'
import styles from './Button.module.css'

type Variant = 'primary' | 'ghost'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  href?: string
  arrow?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', href, arrow = true, children, className = '', ...props }, ref) => {
    const cls = [styles.btn, styles[variant], className].filter(Boolean).join(' ')

    const content = (
      <>
        {children}
        {arrow && <span className={styles.arrow} aria-hidden="true">→</span>}
      </>
    )

    if (href) {
      return (
        <Link href={href} className={cls}>
          {content}
        </Link>
      )
    }

    return (
      <button ref={ref} className={cls} {...props}>
        {content}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
```

- [ ] **Step 3: Verify visually — update stub page.tsx**

```tsx
import Button from '@/components/ui/Button'

export default function Home() {
  return (
    <main style={{ padding: '2rem', display: 'flex', gap: '1rem' }}>
      <Button variant="primary">Start a project</Button>
      <Button variant="ghost">View our work</Button>
    </main>
  )
}
```

Run `npm run dev`. Expected: green-filled primary button and transparent ghost button, arrows slide right on hover.

- [ ] **Step 4: Revert stub page.tsx to simple placeholder**

```tsx
export default function Home() {
  return <main />
}
```

- [ ] **Step 5: Commit**

```bash
git add components/ui/Button.tsx components/ui/Button.module.css app/page.tsx
git commit -m "feat: Button component (primary + ghost variants)"
```

---

## Task 4: SectionLabel, Logo, RuneMedallion components

**Files:**
- Create: `components/ui/SectionLabel.tsx` + `.module.css`
- Create: `components/ui/Logo.tsx` + `.module.css`
- Create: `components/ui/RuneMedallion.tsx` + `.module.css`

- [ ] **Step 1: Create `components/ui/SectionLabel.module.css`**

```css
.label {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  margin-bottom: var(--sp-7);
}

.num {
  color: var(--accent);
  font-weight: var(--fw-medium);
}

.sep {
  color: var(--tv-steel-1);
}

.name {
  color: var(--fg-muted);
}

.hairline {
  display: block;
  width: 40px;
  height: 1px;
  background: var(--border-strong);
  flex-shrink: 0;
}

.ctx {
  color: var(--fg-dim);
  font-size: 10px;
}
```

- [ ] **Step 2: Create `components/ui/SectionLabel.tsx`**

```tsx
import styles from './SectionLabel.module.css'

interface SectionLabelProps {
  num: string       // "01"
  label: string     // "Services"
  context: string   // "Four pillars"
}

export default function SectionLabel({ num, label, context }: SectionLabelProps) {
  return (
    <div className={styles.label}>
      <span className={styles.num}>{num}</span>
      <span className={styles.sep}>·</span>
      <span className={styles.name}>{label}</span>
      <span className={styles.sep}>·</span>
      <span className={styles.hairline} aria-hidden="true" />
      <span className={styles.ctx}>{context}</span>
    </div>
  )
}
```

- [ ] **Step 3: Create `components/ui/Logo.module.css`**

```css
.nav {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  text-decoration: none;
}

.mark {
  width: 28px;
  height: 28px;
  border: 1px solid rgba(124, 255, 178, 0.5);
  border-radius: var(--r-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--accent);
  box-shadow: 0 0 8px rgba(124, 255, 178, 0.3), inset 0 0 8px rgba(124, 255, 178, 0.08);
  flex-shrink: 0;
  line-height: 1;
}

.wordmark {
  font-family: var(--font-display);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semi);
  letter-spacing: 0.14em;
  color: var(--fg);
  text-transform: uppercase;
}

.image {
  display: block;
  height: auto;
}
```

- [ ] **Step 4: Create `components/ui/Logo.tsx`**

```tsx
import Link from 'next/link'
import Image from 'next/image'
import styles from './Logo.module.css'

interface LogoProps {
  variant?: 'nav' | 'wordmark'
}

export default function Logo({ variant = 'nav' }: LogoProps) {
  if (variant === 'wordmark') {
    return (
      <Image
        src="/brand/logo-wordmark.png"
        alt="Techno Vikings"
        width={180}
        height={40}
        className={styles.image}
      />
    )
  }

  return (
    <Link href="/" className={styles.nav} aria-label="Techno Vikings home">
      <span className={styles.mark} aria-hidden="true">ᛉ</span>
      <span className={styles.wordmark}>Techno Vikings</span>
    </Link>
  )
}
```

- [ ] **Step 5: Create `components/ui/RuneMedallion.module.css`**

```css
.medallion {
  width: 88px;
  height: 88px;
  border: 1px solid var(--border);
  border-radius: var(--r-sm);
  background: var(--tv-ink);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
  transition:
    border-color var(--dur-base) var(--ease-out),
    box-shadow var(--dur-base) var(--ease-out);
}

.active {
  border-color: var(--accent);
  box-shadow: 0 0 0 1px rgba(124, 255, 178, 0.2), var(--glow-rune-md);
}

.rune {
  font-size: 36px;
  color: var(--fg-dim);
  line-height: 1;
  transition: color var(--dur-base) var(--ease-out);
}

.active .rune {
  color: var(--accent);
}

.step {
  position: absolute;
  top: 6px;
  left: 8px;
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: 0.12em;
  color: var(--fg-dim);
  transition: color var(--dur-base) var(--ease-out);
}

.active .step {
  color: var(--accent);
}
```

- [ ] **Step 6: Create `components/ui/RuneMedallion.tsx`**

```tsx
import styles from './RuneMedallion.module.css'

interface RuneMedallionProps {
  rune: string       // Unicode Elder Futhark character
  step: number       // 1–4
  active?: boolean
}

export default function RuneMedallion({ rune, step, active = false }: RuneMedallionProps) {
  return (
    <div className={[styles.medallion, active ? styles.active : ''].join(' ')}>
      <span className={styles.step} aria-hidden="true">
        {String(step).padStart(2, '0')}
      </span>
      <span className={styles.rune} aria-hidden="true">{rune}</span>
    </div>
  )
}
```

- [ ] **Step 7: Commit**

```bash
git add components/ui/
git commit -m "feat: SectionLabel, Logo, RuneMedallion UI components"
```

---

## Task 5: Card component

**Files:**
- Create: `components/ui/Card.tsx`
- Create: `components/ui/Card.module.css`

- [ ] **Step 1: Create `components/ui/Card.module.css`**

```css
.card {
  background: var(--tv-ink-2);
  border: 1px solid var(--border);
  border-radius: var(--r-sm);
  padding: 28px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 0;
  text-decoration: none;
  transition:
    border-color var(--dur-slow) var(--ease-out),
    box-shadow var(--dur-slow) var(--ease-out);
  cursor: pointer;
}

/* Radial green wash appears top-right on hover */
.card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 140px;
  height: 140px;
  background: radial-gradient(circle at top right, rgba(124, 255, 178, 0.12), transparent 70%);
  opacity: 0;
  transition: opacity var(--dur-slow) var(--ease-out);
  border-radius: var(--r-sm);
  pointer-events: none;
}

.card:hover {
  border-color: var(--tv-rune-glow);
  box-shadow: 0 0 24px rgba(124, 255, 178, 0.07);
}

.card:hover::before {
  opacity: 1;
}

.card:hover .arrow {
  transform: translateX(3px) translateY(-3px);
}

.rune {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 32px;
  opacity: 0.22;
  color: var(--accent);
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

.index {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  color: var(--accent);
  letter-spacing: var(--tracking-wide);
  margin-bottom: var(--sp-4);
}

.title {
  font-family: var(--font-display);
  font-size: var(--fs-xl);
  font-weight: var(--fw-medium);
  color: var(--fg);
  margin-bottom: var(--sp-3);
  line-height: var(--lh-snug);
}

.desc {
  font-size: var(--fs-sm);
  color: var(--fg-dim);
  line-height: var(--lh-normal);
  margin-bottom: var(--sp-5);
  flex: 1;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-2);
  margin-bottom: var(--sp-5);
}

.tag {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  color: var(--fg-muted);
  background: var(--accent-wash);
  border-radius: var(--r-pill);
  padding: 3px 9px;
}

.footer {
  border-top: 1px solid var(--border-faint);
  padding-top: var(--sp-4);
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
}

.explore {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: 0.1em;
  color: var(--accent);
  text-transform: uppercase;
}

.arrow {
  font-size: var(--fs-sm);
  color: var(--accent);
  transition: transform var(--dur-slow) var(--ease-out);
}
```

- [ ] **Step 2: Create `components/ui/Card.tsx`**

```tsx
import styles from './Card.module.css'

interface CardProps {
  index: number       // 1–4
  total: number       // 4
  rune: string        // Unicode rune character
  title: string
  description: string
  tags: string[]
}

export default function Card({ index, total, rune, title, description, tags }: CardProps) {
  const idx = String(index).padStart(2, '0')
  const tot = String(total).padStart(2, '0')

  return (
    <div className={styles.card}>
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
    </div>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/ui/Card.tsx components/ui/Card.module.css
git commit -m "feat: Card UI component"
```

---

## Task 6: Sanity — setup, schemas, typed client + fetch helpers

**Files:**
- Create: `sanity/sanity.config.ts`
- Create: `sanity/schemas/workItem.ts`
- Create: `sanity/schemas/journalPost.ts`
- Create: `lib/sanity.ts`
- Create: `lib/sanity.test.ts`
- Create: `app/studio/[[...tool]]/page.tsx`
- Modify: `next.config.ts`

**Before starting:** Create a Sanity project at https://sanity.io/manage. Note the Project ID and add it to `.env.local`.

- [ ] **Step 1: Create `sanity/schemas/workItem.ts`**

```ts
import { defineField, defineType } from 'sanity'

export const workItem = defineType({
  name: 'workItem',
  title: 'Work Item',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'year', title: 'Year', type: 'number', validation: (r) => r.required().min(2000).max(2100) }),
    defineField({ name: 'category', title: 'Category', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'stat', title: 'Key Stat', type: 'string', description: 'e.g. +218% conversion or 0.8s LCP' }),
    defineField({
      name: 'accentColor',
      title: 'Accent Color',
      type: 'string',
      options: { list: ['rune', 'ember', 'electric'] },
      initialValue: 'rune',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'featured', title: 'Featured (large 16:9 tile)', type: 'boolean', initialValue: false }),
    defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 0 }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category' },
  },
})
```

- [ ] **Step 2: Create `sanity/schemas/journalPost.ts`**

```ts
import { defineField, defineType } from 'sanity'

export const journalPost = defineType({
  name: 'journalPost',
  title: 'Journal Post',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'publishedAt', title: 'Published At', type: 'datetime', validation: (r) => r.required() }),
    defineField({ name: 'excerpt', title: 'Excerpt', type: 'text', rows: 3, validation: (r) => r.required().max(300) }),
    defineField({ name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }] }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'publishedAt' },
  },
})
```

- [ ] **Step 3: Create `sanity/sanity.config.ts`**

```ts
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { workItem } from './schemas/workItem'
import { journalPost } from './schemas/journalPost'

export default defineConfig({
  name: 'techno-vikings',
  title: 'Techno Vikings',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  plugins: [structureTool(), visionTool()],
  schema: { types: [workItem, journalPost] },
})
```

- [ ] **Step 4: Create `lib/sanity.ts`**

```ts
import { createClient } from 'next-sanity'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

export interface WorkItem {
  _id: string
  title: string
  slug: { current: string }
  year: number
  category: string
  stat: string
  accentColor: 'rune' | 'ember' | 'electric'
  featured: boolean
  sortOrder: number
}

export interface JournalPost {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  excerpt: string
  body: unknown[]
}

export async function getWorkItems(): Promise<WorkItem[]> {
  return sanityClient.fetch(
    `*[_type == "workItem"] | order(sortOrder asc)`,
    {},
    { next: { revalidate: 60 } },
  )
}

export async function getJournalPosts(): Promise<JournalPost[]> {
  return sanityClient.fetch(
    `*[_type == "journalPost"] | order(publishedAt desc)`,
    {},
    { next: { revalidate: 60 } },
  )
}

export async function getJournalPost(slug: string): Promise<JournalPost | null> {
  return sanityClient.fetch(
    `*[_type == "journalPost" && slug.current == $slug][0]`,
    { slug },
    { next: { revalidate: 60 } },
  )
}
```

- [ ] **Step 5: Write the failing tests for Sanity helpers**

Create `lib/sanity.test.ts`:

```ts
import { describe, it, expect, vi, beforeEach } from 'vitest'

// mockFetch must be defined BEFORE vi.mock so it's in scope for the factory.
// Vitest hoists vi.mock to the top of the file, so this variable is captured.
const mockFetch = vi.fn()

vi.mock('next-sanity', () => ({
  createClient: vi.fn(() => ({ fetch: mockFetch })),
}))

// Static imports are resolved after the mock is applied.
import { getWorkItems, getJournalPosts, getJournalPost } from './sanity'

describe('Sanity fetch helpers', () => {
  beforeEach(() => {
    mockFetch.mockReset()
  })

  it('getWorkItems calls fetch with workItem query and revalidate:60', async () => {
    const items = [
      { _id: '1', title: 'NORDFORGE', slug: { current: 'nordforge' }, year: 2026,
        category: 'E-commerce', stat: '+218%', accentColor: 'rune', featured: true, sortOrder: 0 },
    ]
    mockFetch.mockResolvedValueOnce(items)
    const result = await getWorkItems()
    expect(result).toEqual(items)
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('workItem'),
      {},
      { next: { revalidate: 60 } },
    )
  })

  it('getJournalPosts calls fetch with journalPost query and revalidate:60', async () => {
    const posts = [
      { _id: '1', title: 'Post', slug: { current: 'post' },
        publishedAt: '2026-01-01', excerpt: 'Ex', body: [] },
    ]
    mockFetch.mockResolvedValueOnce(posts)
    const result = await getJournalPosts()
    expect(result).toEqual(posts)
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('journalPost'),
      {},
      { next: { revalidate: 60 } },
    )
  })

  it('getJournalPost returns null for unknown slug', async () => {
    mockFetch.mockResolvedValueOnce(null)
    const result = await getJournalPost('unknown')
    expect(result).toBeNull()
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('slug.current'),
      { slug: 'unknown' },
      { next: { revalidate: 60 } },
    )
  })
})
```

- [ ] **Step 6: Run tests — expect FAIL (sanity.ts not created yet)**

```bash
npm test lib/sanity.test.ts
```

Expected: FAIL — cannot find module `./sanity`.

- [ ] **Step 7: Run tests after `lib/sanity.ts` is created (Step 4 above)**

```bash
npm test lib/sanity.test.ts
```

Expected: PASS — 3 tests pass.

- [ ] **Step 8: Create Sanity Studio route**

Create `app/studio/[[...tool]]/page.tsx`:

```tsx
import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity/sanity.config'

export const dynamic = 'force-static'

export default function StudioPage() {
  return <NextStudio config={config} />
}
```

- [ ] **Step 9: Update `next.config.ts` to allow Sanity Studio**

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [],
  },
}

export default nextConfig
```

- [ ] **Step 10: Commit**

```bash
git add sanity/ lib/sanity.ts lib/sanity.test.ts app/studio/
git commit -m "feat: Sanity schemas, typed fetch helpers, embedded Studio"
```

---

## Task 7: Nav component

**Files:**
- Create: `components/nav/Nav.tsx`
- Create: `components/nav/Nav.module.css`

- [ ] **Step 1: Create `components/nav/Nav.module.css`**

```css
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 0 var(--sp-6);
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-6);
  transition:
    background var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out),
    backdrop-filter var(--dur-base) var(--ease-out);
  border-bottom: 1px solid transparent;
}

.scrolled {
  background: rgba(10, 10, 11, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom-color: var(--border-faint);
}

.links {
  display: flex;
  align-items: center;
  gap: var(--sp-7);
  list-style: none;
  margin: 0;
  padding: 0;
}

.link {
  font-family: var(--font-sans);
  font-size: var(--fs-sm);
  color: var(--fg-muted);
  text-decoration: none;
  padding-bottom: 2px;
  border-bottom: 1px solid transparent;
  transition:
    color var(--dur-fast) var(--ease-out),
    border-color var(--dur-fast) var(--ease-out),
    box-shadow var(--dur-fast) var(--ease-out);
}

.link:hover,
.link.active {
  color: var(--fg);
  border-bottom-color: var(--accent);
  box-shadow: 0 1px 0 0 rgba(124, 255, 178, 0.4);
}

.right {
  display: flex;
  align-items: center;
  gap: var(--sp-5);
  flex-shrink: 0;
}

/* Mobile: hide nav links, show only logo + CTA */
@media (max-width: 767px) {
  .links {
    display: none;
  }
}
```

- [ ] **Step 2: Create `components/nav/Nav.tsx`**

```tsx
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={[styles.nav, scrolled ? styles.scrolled : ''].join(' ')}
      role="banner"
    >
      <Logo variant="nav" />

      <nav aria-label="Main navigation">
        <ul className={styles.links}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <Link href={href} className={styles.link}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.right}>
        <Button href="#contact" variant="primary" arrow>
          Start a project
        </Button>
      </div>
    </header>
  )
}
```

- [ ] **Step 3: Add Nav to page.tsx temporarily and verify**

```tsx
import Nav from '@/components/nav/Nav'

export default function Home() {
  return (
    <>
      <Nav />
      <main style={{ height: '200vh', paddingTop: '80px', color: 'white' }}>
        Scroll down to test nav blur
      </main>
    </>
  )
}
```

Run dev. Expected: Nav sticky at top, blurs with border on scroll past 20px.

- [ ] **Step 4: Commit**

```bash
git add components/nav/ app/page.tsx
git commit -m "feat: Nav — sticky, scroll blur, links"
```

---

## Task 8: Hero section

**Files:**
- Create: `components/sections/Hero/Hero.tsx`
- Create: `components/sections/Hero/Hero.module.css`

- [ ] **Step 1: Create `components/sections/Hero/Hero.module.css`**

```css
.hero {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: calc(64px + var(--sp-12)) var(--sp-6) var(--sp-12);
}

/* Radial glow blobs */
.glowGreen {
  position: absolute;
  top: -120px;
  right: -120px;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: var(--tv-rune);
  filter: blur(120px);
  opacity: 0.12;
  pointer-events: none;
}

.glowEmber {
  position: absolute;
  bottom: -160px;
  left: -160px;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: var(--tv-ember);
  filter: blur(110px);
  opacity: 0.1;
  pointer-events: none;
}

.inner {
  position: relative;
  max-width: var(--container);
  margin: 0 auto;
  width: 100%;
}

.metaRow {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--fg-dim);
  display: flex;
  align-items: center;
  gap: var(--sp-4);
  flex-wrap: wrap;
  margin-bottom: var(--sp-6);
}

.pulseDot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
}

@media (prefers-reduced-motion: reduce) {
  .pulseDot { animation: none; }
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent);
  font-weight: var(--fw-medium);
  margin-bottom: var(--sp-5);
}

.h1 {
  font-size: clamp(64px, 8vw, 120px);
  font-weight: var(--fw-medium);
  letter-spacing: -0.045em;
  line-height: 0.95;
  margin-bottom: var(--sp-8);
  max-width: 900px;
}

.leadRow {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--sp-8);
  margin-bottom: var(--sp-10);
}

.lead {
  font-size: var(--fs-lg);
  line-height: var(--lh-normal);
  color: var(--fg-muted);
  max-width: 42ch;
}

.ctaGroup {
  display: flex;
  gap: var(--sp-4);
  flex-shrink: 0;
}

.divider {
  height: 1px;
  background: var(--border-strong);
  margin-bottom: var(--sp-7);
}

.trustBar {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.trustCell {
  text-align: center;
  padding: var(--sp-5) var(--sp-3);
}

.trustCell + .trustCell {
  border-left: 1px solid var(--border-faint);
}

.trustNum {
  font-family: var(--font-display);
  font-size: var(--fs-2xl);
  font-weight: var(--fw-medium);
  color: var(--fg);
  line-height: 1;
  margin-bottom: var(--sp-2);
}

.trustSub {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--fg-dim);
}

@media (max-width: 767px) {
  .leadRow {
    flex-direction: column;
    align-items: flex-start;
  }

  .trustBar {
    grid-template-columns: repeat(2, 1fr);
  }

  .trustCell + .trustCell {
    border-left: none;
  }

  .trustCell:nth-child(2n + 1) {
    border-left: none;
  }

  .trustCell:nth-child(n + 3) {
    border-top: 1px solid var(--border-faint);
  }

  .trustCell:nth-child(2n) {
    border-left: 1px solid var(--border-faint);
  }
}
```

- [ ] **Step 2: Create `components/sections/Hero/Hero.tsx`**

```tsx
import Button from '@/components/ui/Button'
import styles from './Hero.module.css'

const TRUST = [
  { num: '16 yr', sub: 'Combined craft' },
  { num: '4', sub: 'Sites delivered' },
  { num: 'Next.js', sub: 'App Router stack' },
  { num: 'Canada', sub: 'Registered business' },
]

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.glowGreen} aria-hidden="true" />
      <div className={styles.glowEmber} aria-hidden="true" />

      <div className={styles.inner}>
        <p className={styles.metaRow}>
          <span>TV · 2026 / R.07</span>
          <span aria-hidden="true">|</span>
          <span>
            <span className={styles.pulseDot} aria-hidden="true" />
            {' '}Accepting Q3 projects
          </span>
          <span aria-hidden="true">|</span>
          <span>Canada</span>
        </p>

        <p className={styles.eyebrow}>Web, forged to ship</p>

        <h1 id="hero-heading" className={styles.h1}>
          Build websites that{' '}
          <span className="tv-accent">rank</span>
          {', '}convert, and stand the test.
        </h1>

        <div className={styles.leadRow}>
          <p className={styles.lead}>
            We turn outdated websites into fast, conversion-ready platforms — built with
            Next.js, engineered for search, and shipped with craft.
          </p>
          <div className={styles.ctaGroup}>
            <Button href="#contact" variant="primary">Start a project</Button>
            <Button href="#work" variant="ghost">View our work</Button>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.trustBar} role="list" aria-label="Key credentials">
          {TRUST.map(({ num, sub }) => (
            <div key={sub} className={styles.trustCell} role="listitem">
              <div className={styles.trustNum}>{num}</div>
              <div className={styles.trustSub}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add to page.tsx and verify**

```tsx
import Nav from '@/components/nav/Nav'
import Hero from '@/components/sections/Hero/Hero'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
      </main>
    </>
  )
}
```

Run dev. Expected: full-viewport Hero with green + ember glows, meta row with pulse dot, large H1 with "rank" in green, two buttons, trust bar at bottom.

- [ ] **Step 4: Commit**

```bash
git add components/sections/Hero/ app/page.tsx
git commit -m "feat: Hero section"
```

---

## Task 9: Services section

**Files:**
- Create: `components/sections/Services/Services.tsx`
- Create: `components/sections/Services/Services.module.css`

- [ ] **Step 1: Create `components/sections/Services/Services.module.css`**

```css
.section {
  padding: var(--sp-12) var(--sp-6);
  background: var(--bg);
}

.inner {
  max-width: var(--container);
  margin: 0 auto;
}

.heading {
  font-size: var(--fs-3xl);
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-9);
  max-width: 600px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 767px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Create `components/sections/Services/Services.tsx`**

```tsx
import SectionLabel from '@/components/ui/SectionLabel'
import Card from '@/components/ui/Card'
import styles from './Services.module.css'

const SERVICES = [
  {
    index: 1,
    rune: 'ᛃ',
    title: 'Modern Redesigns',
    description:
      'Transform outdated sites into fast, conversion-ready platforms with polished UX and purposeful motion.',
    tags: ['Design', 'UX', 'Motion'],
  },
  {
    index: 2,
    rune: 'ᛏ',
    title: 'SEO-Engineered Dev',
    description:
      'Next.js builds wired for Core Web Vitals, structured data, and organic growth from day one.',
    tags: ['Next.js', 'Schema', 'CWV'],
  },
  {
    index: 3,
    rune: 'ᚨ',
    title: 'AI Chatbots',
    description:
      'LLM-powered assistants trained on your content — from RAG pipelines to full platform integrations.',
    tags: ['LLM', 'RAG', 'Integrations'],
  },
  {
    index: 4,
    rune: 'ᛞ',
    title: 'Brand & Identity',
    description:
      'Visual systems, token-based design languages, and guidelines that scale across every touchpoint.',
    tags: ['Identity', 'Tokens', 'Guidelines'],
  },
]

export default function Services() {
  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <div className={styles.inner}>
        <SectionLabel num="02" label="Services" context="Four pillars" />
        <h2 id="services-heading" className={styles.heading}>
          Everything you need to{' '}
          <span className="tv-accent">ship sharper</span>.
        </h2>
        <div className={styles.grid}>
          {SERVICES.map((s) => (
            <Card key={s.title} {...s} total={4} />
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add to page.tsx and verify**

Add `<Services />` after `<Hero />` in `app/page.tsx`. Run dev. Expected: 2×2 card grid, rune glyphs, hover effects.

- [ ] **Step 4: Commit**

```bash
git add components/sections/Services/ app/page.tsx
git commit -m "feat: Services section"
```

---

## Task 10: Work section

**Files:**
- Create: `components/sections/Work/WorkTile.tsx`
- Create: `components/sections/Work/WorkTile.module.css`
- Create: `components/sections/Work/Work.tsx`
- Create: `components/sections/Work/Work.module.css`

- [ ] **Step 1: Create `components/sections/Work/WorkTile.module.css`**

```css
.tile {
  border: 1px solid var(--border);
  border-radius: var(--r-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    transform var(--dur-slow) var(--ease-out),
    border-color var(--dur-slow) var(--ease-out),
    box-shadow var(--dur-slow) var(--ease-out);
  cursor: pointer;
}

.tile:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: var(--shadow-lg);
}

.tile:hover .arrow {
  transform: translate(4px, -4px);
}

/* Procedural HUD artwork */
.art {
  position: relative;
  background: var(--tv-black);
  overflow: hidden;
}

.art.featured {
  aspect-ratio: 16 / 9;
}

.art.stacked {
  aspect-ratio: 4 / 3;
}

/* Color glow */
.glow {
  position: absolute;
  inset: 0;
  opacity: 0.25;
}

.glow.rune {
  background: radial-gradient(circle at 60% 40%, var(--tv-rune), transparent 65%);
}

.glow.ember {
  background: radial-gradient(circle at 60% 40%, var(--tv-ember), transparent 65%);
}

.glow.electric {
  background: radial-gradient(circle at 60% 40%, var(--tv-electric), transparent 65%);
}

/* HUD grid lines */
.grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size: 40px 40px;
}

/* Inset bordered rectangle */
.inset {
  position: absolute;
  inset: 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 2px;
}

/* HUD ticks */
.ticks {
  position: absolute;
  top: 10px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.35);
}

/* Bottom band */
.band {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--sp-4) var(--sp-5) var(--sp-5);
  background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, transparent 100%);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--sp-3);
}

.category {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--fg-muted);
}

.stat {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  display: flex;
  align-items: center;
  gap: 4px;
}

.stat.rune { color: var(--tv-rune); }
.stat.ember { color: var(--tv-ember); }
.stat.electric { color: var(--tv-electric); }

.arrow {
  transition: transform var(--dur-slow) var(--ease-out);
  font-size: 13px;
}
```

- [ ] **Step 2: Create `components/sections/Work/WorkTile.tsx`**

```tsx
import type { WorkItem } from '@/lib/sanity'
import styles from './WorkTile.module.css'

interface WorkTileProps {
  item: WorkItem
}

export default function WorkTile({ item }: WorkTileProps) {
  return (
    <article className={styles.tile} aria-label={item.title}>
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
    </article>
  )
}
```

- [ ] **Step 3: Create `components/sections/Work/Work.module.css`**

```css
.section {
  padding: var(--sp-12) var(--sp-6);
  background: var(--tv-black);
}

.inner {
  max-width: var(--container);
  margin: 0 auto;
}

.heading {
  font-size: var(--fs-3xl);
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-9);
  max-width: 600px;
}

.grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 12px;
}

.stacked {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (max-width: 767px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Create `components/sections/Work/Work.tsx`**

```tsx
import SectionLabel from '@/components/ui/SectionLabel'
import WorkTile from './WorkTile'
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
        <div className={styles.grid}>
          {featured && <WorkTile item={featured} />}
          <div className={styles.stacked}>
            {secondary.map((item) => (
              <WorkTile key={item._id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Update `app/page.tsx` to fetch and pass work items**

```tsx
import Nav from '@/components/nav/Nav'
import Hero from '@/components/sections/Hero/Hero'
import Services from '@/components/sections/Services/Services'
import Work from '@/components/sections/Work/Work'
import { getWorkItems } from '@/lib/sanity'

export default async function Home() {
  const workItems = await getWorkItems()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work items={workItems} />
      </main>
    </>
  )
}
```

- [ ] **Step 6: Seed stub data in Sanity Studio**

Open http://localhost:3000/studio. Add 3 work items:
- Title: NORDFORGE · Category: E-commerce Redesign · Year: 2026 · Stat: +218% conversion · Accent: rune · Featured: true · Sort: 0
- Title: VALKYRIE AI · Category: Product marketing site · Year: 2025 · Stat: 0.8s LCP · Accent: ember · Featured: false · Sort: 1
- Title: HIMINBJORG · Category: Brand + SaaS UI · Year: 2025 · Stat: 2× organic traffic · Accent: electric · Featured: false · Sort: 2

- [ ] **Step 7: Verify work section renders with Sanity data**

Run dev and confirm the work grid renders 1 featured tile + 2 stacked tiles with correct accent colors.

- [ ] **Step 8: Commit**

```bash
git add components/sections/Work/ app/page.tsx
git commit -m "feat: Work section — procedural HUD tiles, Sanity-driven"
```

---

## Task 11: Process section

**Files:**
- Create: `components/sections/Process/Process.tsx`
- Create: `components/sections/Process/Process.module.css`

- [ ] **Step 1: Create `components/sections/Process/Process.module.css`**

```css
.section {
  padding: var(--sp-12) var(--sp-6);
  background: var(--bg);
}

.inner {
  max-width: var(--container);
  margin: 0 auto;
}

.heading {
  font-size: var(--fs-3xl);
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-10);
  max-width: 560px;
}

.ribbon {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--sp-5);
  position: relative;
}

/* Horizontal connector hairline at y=44px (medallion center) */
.ribbon::before {
  content: '';
  position: absolute;
  top: 44px;
  left: 10%;
  right: 10%;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--border) 20%, var(--border) 80%, transparent);
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--sp-4);
}

.title {
  font-family: var(--font-display);
  font-size: var(--fs-md);
  font-weight: var(--fw-medium);
  color: var(--fg);
}

.desc {
  font-size: var(--fs-sm);
  color: var(--fg-dim);
  line-height: var(--lh-normal);
  max-width: 22ch;
}

.pill {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: 0.12em;
  color: var(--accent);
  background: var(--accent-wash);
  border-radius: var(--r-pill);
  padding: 3px 10px;
}

@media (max-width: 767px) {
  .ribbon {
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-8);
  }

  .ribbon::before {
    display: none;
  }
}
```

- [ ] **Step 2: Create `components/sections/Process/Process.tsx`**

```tsx
import SectionLabel from '@/components/ui/SectionLabel'
import RuneMedallion from '@/components/ui/RuneMedallion'
import styles from './Process.module.css'

const STEPS = [
  { rune: 'ᚨ', title: 'Signal', desc: 'Audit + 12-week map', duration: '1 week', active: true },
  { rune: 'ᛞ', title: 'Design', desc: 'Visual system + prototypes', duration: '2–3 weeks', active: false },
  { rune: 'ᛏ', title: 'Forge', desc: 'Next.js build + integrations', duration: '4–6 weeks', active: false },
  { rune: 'ᛃ', title: 'Harvest', desc: 'Launch + measurement', duration: 'Ongoing', active: false },
]

export default function Process() {
  return (
    <section id="process" className={styles.section} aria-labelledby="process-heading">
      <div className={styles.inner}>
        <SectionLabel num="04" label="Process" context="From signal to harvest" />
        <h2 id="process-heading" className={styles.heading}>
          A calm, deliberate path to{' '}
          <span className="tv-accent">launch</span>.
        </h2>
        <div className={styles.ribbon}>
          {STEPS.map((step, i) => (
            <div key={step.title} className={styles.step}>
              <RuneMedallion rune={step.rune} step={i + 1} active={step.active} />
              <div className={styles.title}>{step.title}</div>
              <p className={styles.desc}>{step.desc}</p>
              <span className={styles.pill}>{step.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add to page.tsx and verify**

Add `<Process />` after `<Work />`. Verify 4-col ribbon, hairline connector, first medallion glowing.

- [ ] **Step 4: Commit**

```bash
git add components/sections/Process/ app/page.tsx
git commit -m "feat: Process section — 4-step ribbon with RuneMedallions"
```

---

## Task 12: ContactCTA section

**Files:**
- Create: `components/sections/ContactCTA/ContactCTA.tsx`
- Create: `components/sections/ContactCTA/ContactCTA.module.css`

- [ ] **Step 1: Create `components/sections/ContactCTA/ContactCTA.module.css`**

```css
.section {
  position: relative;
  overflow: hidden;
  padding: var(--sp-12) var(--sp-6);
  background: var(--bg);
}

.glow {
  position: absolute;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 400px;
  border-radius: 50%;
  background: var(--tv-rune);
  filter: blur(120px);
  opacity: 0.07;
  pointer-events: none;
}

.inner {
  position: relative;
  max-width: 680px;
  margin: 0 auto;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent);
  font-weight: var(--fw-medium);
  margin-bottom: var(--sp-4);
}

.heading {
  font-size: var(--fs-3xl);
  font-weight: var(--fw-medium);
  letter-spacing: var(--tracking-tight);
  line-height: var(--lh-snug);
  margin-bottom: var(--sp-5);
}

.lead {
  font-size: var(--fs-base);
  color: var(--fg-muted);
  line-height: var(--lh-normal);
  max-width: 52ch;
  margin-bottom: var(--sp-8);
}

.form {
  display: flex;
  flex-direction: column;
  gap: var(--sp-6);
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sp-6);
}

.field {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.label {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--fg-dim);
}

.input,
.textarea {
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  color: var(--fg);
  font-family: var(--font-sans);
  font-size: var(--fs-base);
  padding: var(--sp-4) 0;
  outline: none;
  width: 100%;
  transition: border-color var(--dur-fast) var(--ease-out),
              box-shadow var(--dur-fast) var(--ease-out);
  resize: vertical;
}

.textarea {
  min-height: 100px;
}

.input:focus,
.textarea:focus {
  border-bottom-color: var(--accent);
  box-shadow: 0 1px 0 0 rgba(124, 255, 178, 0.4);
}

.input::placeholder,
.textarea::placeholder {
  color: var(--fg-faint);
}

.formFooter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-5);
  flex-wrap: wrap;
}

.emailAlt {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--fg-dim);
}

.emailAlt a {
  color: var(--fg-muted);
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease-out);
}

.emailAlt a:hover {
  color: var(--accent);
}

/* Success state */
.success {
  border: 1px solid var(--accent);
  border-radius: var(--r-sm);
  box-shadow: var(--glow-rune-sm);
  padding: var(--sp-9) var(--sp-7);
  text-align: center;
}

.successEyebrow {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: var(--sp-4);
}

.successHeading {
  font-family: var(--font-display);
  font-size: var(--fs-2xl);
  font-weight: var(--fw-medium);
  color: var(--fg);
  line-height: var(--lh-snug);
}

@media (max-width: 767px) {
  .row {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Create `components/sections/ContactCTA/ContactCTA.tsx`**

```tsx
'use client'

import { useState } from 'react'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import styles from './ContactCTA.module.css'

interface FormState {
  name: string
  email: string
  brief: string
}

export default function ContactCTA() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', brief: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [submittedName, setSubmittedName] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setSubmittedName(data.name)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <SectionLabel num="05" label="Contact" context="Start a project" />

        {status === 'success' ? (
          <div className={styles.success} role="alert">
            <p className={styles.successEyebrow}>Signal received</p>
            <p className={styles.successHeading}>
              We&apos;ll be in touch inside 1 business day, {submittedName}.{' '}
              <span aria-hidden="true">ᛉ</span>
            </p>
          </div>
        ) : (
          <>
            <p className={styles.eyebrow}>Ready when you are</p>
            <h2 id="contact-heading" className={styles.heading}>
              Let&apos;s build something worth{' '}
              <span className="tv-accent">sharing</span>.
            </h2>
            <p className={styles.lead}>
              Tell us a little about your project. We&apos;ll reply within one business day
              with a short plan or a direct line to a partner.
            </p>

            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="name" className={styles.label}>01 · Your name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className={styles.input}
                    value={form.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                    placeholder="Oleh Denysenko"
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="email" className={styles.label}>02 · Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={styles.input}
                    value={form.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                    placeholder="oleh@company.com"
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="brief" className={styles.label}>03 · Brief</label>
                <textarea
                  id="brief"
                  name="brief"
                  className={styles.textarea}
                  value={form.brief}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your project — what it is, where it lives, what needs to change."
                />
              </div>

              <div className={styles.formFooter}>
                <p className={styles.emailAlt}>
                  Or email{' '}
                  <a href="mailto:oleh@thetechnovikings.com">oleh@thetechnovikings.com</a>
                </p>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={status === 'sending'}
                  arrow
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                </Button>
              </div>

              {status === 'error' && (
                <p role="alert" style={{ color: 'var(--tv-danger)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
                  Something went wrong. Please email directly at oleh@thetechnovikings.com.
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Add to page.tsx and verify**

Add `<ContactCTA />` after `<Process />`. Verify form renders, focus states, placeholder text.

- [ ] **Step 4: Commit**

```bash
git add components/sections/ContactCTA/ app/page.tsx
git commit -m "feat: ContactCTA section — form + success state"
```

---

## Task 13: Contact API route

**Files:**
- Create: `app/api/contact/route.ts`
- Create: `app/api/contact/route.test.ts`

- [ ] **Step 1: Write failing tests**

Create `app/api/contact/route.test.ts`:

```ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'

vi.mock('resend', () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: vi.fn().mockResolvedValue({ data: { id: 'test-id' }, error: null }),
    },
  })),
}))

const { POST } = await import('./route')

describe('POST /api/contact', () => {
  it('returns 400 when name is missing', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ email: 'test@test.com', brief: 'Hello' }),
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.error).toBeDefined()
  })

  it('returns 400 when email is missing', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: 'Oleh', brief: 'Hello' }),
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('returns 400 when brief is missing', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: 'Oleh', email: 'test@test.com' }),
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('returns { ok: true, name } on success', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: 'Oleh', email: 'test@test.com', brief: 'Need a site' }),
    })
    const res = await POST(req)
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body).toEqual({ ok: true, name: 'Oleh' })
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test app/api/contact/route.test.ts
```

Expected: FAIL — route.ts doesn't exist yet.

- [ ] **Step 3: Create `app/api/contact/route.ts`**

```ts
import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)

  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { name, email, brief } = body as { name?: string; email?: string; brief?: string }

  if (!name?.trim() || !email?.trim() || !brief?.trim()) {
    return NextResponse.json({ error: 'Missing required fields: name, email, brief' }, { status: 400 })
  }

  await resend.emails.send({
    from: 'Techno Vikings Site <noreply@thetechnovikings.com>',
    to: 'oleh@thetechnovikings.com',
    replyTo: email,
    subject: `New project inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nBrief:\n${brief}`,
  })

  return NextResponse.json({ ok: true, name })
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test app/api/contact/route.test.ts
```

Expected: PASS — 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git add app/api/contact/
git commit -m "feat: contact API route — validates fields, sends via Resend"
```

---

## Task 14: Footer

**Files:**
- Create: `components/footer/Footer.tsx`
- Create: `components/footer/Footer.module.css`

- [ ] **Step 1: Create `components/footer/Footer.module.css`**

```css
.footer {
  background: var(--tv-black);
  padding: var(--sp-10) var(--sp-6) var(--sp-7);
}

.inner {
  max-width: var(--container);
  margin: 0 auto;
}

.cols {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: var(--sp-8);
  margin-bottom: var(--sp-8);
}

.colLabel {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: var(--sp-4);
  display: block;
}

.blurb {
  font-size: var(--fs-sm);
  color: var(--fg-dim);
  line-height: var(--lh-normal);
  max-width: 28ch;
  margin-top: var(--sp-4);
}

.links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.link {
  font-size: var(--fs-sm);
  color: var(--fg-dim);
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease-out);
}

.link:hover {
  color: var(--fg-muted);
}

.divider {
  height: 1px;
  background: var(--border-strong);
  margin-bottom: var(--sp-6);
}

.bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-5);
  flex-wrap: wrap;
}

.copy,
.legal {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: 0.1em;
  color: var(--fg-dim);
}

.tagline {
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent);
}

.legal a {
  color: var(--fg-dim);
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease-out);
}

.legal a:hover {
  color: var(--fg-muted);
}

@media (max-width: 767px) {
  .cols {
    grid-template-columns: 1fr 1fr;
    gap: var(--sp-7);
  }

  .bottom {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
```

- [ ] **Step 2: Create `components/footer/Footer.tsx`**

```tsx
import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import styles from './Footer.module.css'

const SERVICES = ['Modern Redesigns', 'SEO-Engineered Dev', 'AI Chatbots', 'Brand & Identity']
const COMPANY = ['About', 'Process', 'Journal', 'Work']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="about" className={styles.footer} aria-label="Site footer">
      <div className={styles.inner}>
        <div className={styles.cols}>
          <div>
            <Logo variant="nav" />
            <p className={styles.blurb}>
              Bold. Premium. Futuristic. We forge websites that rank, convert, and stand the test.
            </p>
          </div>

          <div>
            <span className={styles.colLabel}>Services</span>
            <ul className={styles.links}>
              {SERVICES.map((s) => (
                <li key={s}>
                  <Link href="#services" className={styles.link}>{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className={styles.colLabel}>Company</span>
            <ul className={styles.links}>
              {COMPANY.map((c) => (
                <li key={c}>
                  <Link href={`#${c.toLowerCase()}`} className={styles.link}>{c}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className={styles.colLabel}>Contact</span>
            <ul className={styles.links}>
              <li>
                <a href="mailto:oleh@thetechnovikings.com" className={styles.link}>
                  oleh@thetechnovikings.com
                </a>
              </li>
              <li><span className={styles.link}>Canada</span></li>
              <li>
                <Link href="#contact" className={styles.link}>Start a project</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <span className={styles.copy}>© {year} Techno Vikings Inc.</span>
          <span className={styles.tagline}>
            <span aria-hidden="true">ᛉ</span> Forge · Ship · Rank
          </span>
          <span className={styles.legal}>
            <Link href="/privacy">Privacy</Link>
            {' · '}
            <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 3: Commit**

```bash
git add components/footer/
git commit -m "feat: Footer — 4-col layout, Forge · Ship · Rank tagline"
```

---

## Task 15: Homepage assembly

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Write final `app/page.tsx`**

```tsx
import Nav from '@/components/nav/Nav'
import Hero from '@/components/sections/Hero/Hero'
import Services from '@/components/sections/Services/Services'
import Work from '@/components/sections/Work/Work'
import Process from '@/components/sections/Process/Process'
import ContactCTA from '@/components/sections/ContactCTA/ContactCTA'
import Footer from '@/components/footer/Footer'
import { getWorkItems } from '@/lib/sanity'

export default async function Home() {
  const workItems = await getWorkItems()

  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Work items={workItems} />
        <Process />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Add padding-top to first section (Nav overlap)**

In `styles/globals.css`, add:

```css
/* First section sits below fixed nav */
main > section:first-child {
  scroll-margin-top: 64px;
}

section[id] {
  scroll-margin-top: 80px;
}
```

- [ ] **Step 3: Run dev and do a full visual pass**

Open http://localhost:3000. Scroll through all sections end to end. Check:
- Nav blurs on scroll
- Hero glows visible, H1 "rank" in green
- Services 2×2 grid, card hover effects
- Work tiles render with correct accent colors
- Process ribbon with glowing first medallion
- Contact form renders, submit fires POST to /api/contact
- Footer renders all columns, copyright year correct

- [ ] **Step 4: Run type check**

```bash
npx tsc --noEmit
```

Expected: no type errors.

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx styles/globals.css
git commit -m "feat: homepage assembly — all sections composed"
```

---

## Task 16: Journal pages

**Files:**
- Create: `app/journal/page.tsx`
- Create: `app/journal/[slug]/page.tsx`

- [ ] **Step 1: Create `app/journal/page.tsx`**

```tsx
import Link from 'next/link'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'
import SectionLabel from '@/components/ui/SectionLabel'
import { getJournalPosts } from '@/lib/sanity'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Journal — Techno Vikings',
  description: 'Thoughts on web performance, SEO, and the craft of building for the web.',
}

export default async function JournalPage() {
  const posts = await getJournalPosts()

  return (
    <>
      <Nav />
      <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
        <section style={{ padding: 'var(--sp-12) var(--sp-6)', maxWidth: 'var(--container)', margin: '0 auto' }}>
          <SectionLabel num="06" label="Journal" context="Writing on the craft" />
          <h1 style={{ fontSize: 'var(--fs-3xl)', fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--tracking-tight)', marginBottom: 'var(--sp-10)' }}>
            Thoughts on building{' '}
            <span className="tv-accent">better</span>.
          </h1>

          {posts.length === 0 ? (
            <p style={{ color: 'var(--fg-dim)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-sm)', letterSpacing: '0.1em' }}>
              No posts yet. Check back soon.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-7)' }}>
              {posts.map((post) => (
                <li key={post._id} style={{ borderBottom: '1px solid var(--border-faint)', paddingBottom: 'var(--sp-7)' }}>
                  <Link href={`/journal/${post.slug.current}`} style={{ textDecoration: 'none' }}>
                    <time
                      dateTime={post.publishedAt}
                      style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: 'var(--sp-3)' }}
                    >
                      {new Date(post.publishedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </time>
                    <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 'var(--fw-medium)', color: 'var(--fg)', marginBottom: 'var(--sp-3)', letterSpacing: 'var(--tracking-tight)' }}>
                      {post.title}
                    </h2>
                    <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--fg-dim)', lineHeight: 'var(--lh-normal)', maxWidth: '62ch' }}>
                      {post.excerpt}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 2: Install Portable Text renderer**

```bash
npm install @portabletext/react
```

- [ ] **Step 3: Create `app/journal/[slug]/page.tsx`**

```tsx
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import Nav from '@/components/nav/Nav'
import Footer from '@/components/footer/Footer'
import { getJournalPost, getJournalPosts } from '@/lib/sanity'
import type { Metadata } from 'next'

export const revalidate = 60

interface PageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  const posts = await getJournalPosts()
  return posts.map((p) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getJournalPost(params.slug)
  if (!post) return {}
  return {
    title: `${post.title} — Techno Vikings`,
    description: post.excerpt,
  }
}

export default async function JournalPostPage({ params }: PageProps) {
  const post = await getJournalPost(params.slug)
  if (!post) notFound()

  return (
    <>
      <Nav />
      <main style={{ paddingTop: '64px', minHeight: '100vh' }}>
        <article style={{ padding: 'var(--sp-12) var(--sp-6)', maxWidth: '680px', margin: '0 auto' }}>
          <time
            dateTime={post.publishedAt}
            style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-xs)', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: 'var(--sp-5)' }}
          >
            {new Date(post.publishedAt).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
          </time>
          <h1 style={{ fontSize: 'var(--fs-3xl)', fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--tracking-tight)', lineHeight: 'var(--lh-snug)', marginBottom: 'var(--sp-8)' }}>
            {post.title}
          </h1>
          <div style={{ fontSize: 'var(--fs-base)', lineHeight: 'var(--lh-loose)', color: 'var(--fg-muted)' }}>
            <PortableText value={post.body as never} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
```

- [ ] **Step 4: Commit**

```bash
git add app/journal/
git commit -m "feat: journal index and post pages"
```

---

## Task 17: OG image + metadata

**Files:**
- Create: `app/opengraph-image.tsx`

- [ ] **Step 1: Create `app/opengraph-image.tsx`**

```tsx
import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Techno Vikings — Forge · Ship · Rank'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A0A0B',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Green glow */}
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'rgba(124,255,178,0.12)',
            filter: 'blur(80px)',
          }}
        />

        {/* Rune mark */}
        <div
          style={{
            fontSize: '48px',
            color: '#7CFFB2',
            marginBottom: '16px',
            textShadow: '0 0 40px rgba(124,255,178,0.6)',
          }}
        >
          ᛉ
        </div>

        {/* Wordmark */}
        <div
          style={{
            fontSize: '52px',
            fontWeight: '600',
            color: '#FFFFFF',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          TECHNO VIKINGS
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: '18px',
            color: '#7CFFB2',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}
        >
          FORGE · SHIP · RANK
        </div>
      </div>
    ),
    { ...size },
  )
}
```

- [ ] **Step 2: Verify OG image**

Open http://localhost:3000/opengraph-image in browser. Expected: dark background, green ᛉ rune, TECHNO VIKINGS wordmark, FORGE · SHIP · RANK tagline in green.

- [ ] **Step 3: Commit**

```bash
git add app/opengraph-image.tsx
git commit -m "feat: OG image via @vercel/og"
```

---

## Task 18: Framer Motion scroll reveals + pulse

**Files:**
- Modify: `components/sections/Hero/Hero.tsx` — pulse dot already uses CSS; no Framer needed
- Create: `components/ui/RevealOnScroll.tsx`
- Modify: `components/sections/Services/Services.tsx`
- Modify: `components/sections/Work/Work.tsx`
- Modify: `components/sections/Process/Process.tsx`
- Modify: `components/sections/ContactCTA/ContactCTA.tsx`

- [ ] **Step 1: Create `components/ui/RevealOnScroll.tsx`**

```tsx
'use client'

import { motion, useReducedMotion } from 'framer-motion'

interface RevealOnScrollProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export default function RevealOnScroll({ children, delay = 0, className }: RevealOnScrollProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 2: Wrap Services cards in RevealOnScroll**

In `components/sections/Services/Services.tsx`, add staggered reveals to the card grid. Import `RevealOnScroll` and wrap each card:

```tsx
import RevealOnScroll from '@/components/ui/RevealOnScroll'

// Inside the grid:
{SERVICES.map((s, i) => (
  <RevealOnScroll key={s.title} delay={i * 0.1}>
    <Card {...s} total={4} />
  </RevealOnScroll>
))}
```

- [ ] **Step 3: Wrap Work section heading + tiles**

In `components/sections/Work/Work.tsx`, wrap the heading and each tile:

```tsx
import RevealOnScroll from '@/components/ui/RevealOnScroll'

// Wrap heading:
<RevealOnScroll>
  <h2 ...>...</h2>
</RevealOnScroll>

// Wrap featured tile:
<RevealOnScroll>
  {featured && <WorkTile item={featured} />}
</RevealOnScroll>

// Wrap stacked tiles:
{secondary.map((item, i) => (
  <RevealOnScroll key={item._id} delay={0.15 + i * 0.1}>
    <WorkTile item={item} />
  </RevealOnScroll>
))}
```

- [ ] **Step 4: Wrap Process steps**

In `components/sections/Process/Process.tsx`, wrap each step:

```tsx
import RevealOnScroll from '@/components/ui/RevealOnScroll'

{STEPS.map((step, i) => (
  <RevealOnScroll key={step.title} delay={i * 0.12} className={styles.step}>
    <RuneMedallion ... />
    ...
  </RevealOnScroll>
))}
```

Note: Remove `className={styles.step}` from the `<div>` and move it to `<RevealOnScroll className={styles.step}>`.

- [ ] **Step 5: Wrap ContactCTA content**

In `components/sections/ContactCTA/ContactCTA.tsx`, wrap the heading block:

```tsx
import RevealOnScroll from '@/components/ui/RevealOnScroll'

// Wrap the eyebrow + heading + lead:
<RevealOnScroll>
  <p className={styles.eyebrow}>...</p>
  <h2 ...>...</h2>
  <p className={styles.lead}>...</p>
</RevealOnScroll>
```

- [ ] **Step 6: Run dev and verify animations**

Scroll through the page. Expected: sections fade + slide up as they enter viewport. On a device/browser with `prefers-reduced-motion: reduce`, animations are disabled.

- [ ] **Step 7: Commit**

```bash
git add components/ui/RevealOnScroll.tsx components/sections/
git commit -m "feat: Framer Motion scroll reveals — fade+translate, reduced-motion safe"
```

---

## Task 19: Mobile responsiveness

**Files:**
- Modify: `components/nav/Nav.tsx` + `Nav.module.css` — add hamburger for mobile
- Review all section CSS modules — breakpoints already included from previous tasks

- [ ] **Step 1: Add hamburger menu to Nav**

Update `components/nav/Nav.module.css` — add mobile classes:

```css
.menuBtn {
  display: none;
  background: transparent;
  border: none;
  color: var(--fg);
  cursor: pointer;
  padding: var(--sp-2);
  line-height: 1;
}

.mobileMenu {
  display: none;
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

.mobileMenu.open {
  display: flex;
}

.mobileLink {
  font-family: var(--font-display);
  font-size: var(--fs-2xl);
  font-weight: var(--fw-medium);
  color: var(--fg-muted);
  text-decoration: none;
  transition: color var(--dur-fast) var(--ease-out);
}

.mobileLink:hover {
  color: var(--fg);
}

@media (max-width: 767px) {
  .menuBtn {
    display: flex;
  }

  .right > :not(.menuBtn) {
    display: none;
  }
}
```

Update `components/nav/Nav.tsx` — add mobile menu state and hamburger:

```tsx
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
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

  // Close menu on route change / link click
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={[styles.nav, scrolled ? styles.scrolled : ''].join(' ')} role="banner">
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
          <Button href="#contact" variant="primary" arrow>Start a project</Button>
          <button
            className={styles.menuBtn}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={[styles.mobileMenu, menuOpen ? styles.open : ''].join(' ')} role="dialog" aria-modal="true">
        {NAV_LINKS.map(({ label, href }) => (
          <Link key={label} href={href} className={styles.mobileLink} onClick={closeMenu}>
            {label}
          </Link>
        ))}
        <Button href="#contact" variant="primary" arrow onClick={closeMenu}>
          Start a project
        </Button>
      </div>
    </>
  )
}
```

- [ ] **Step 2: Test mobile layout at 375px**

In browser DevTools, set viewport to 375px wide. Scroll through all sections. Check:
- Nav shows hamburger, links hidden
- Hamburger opens full-screen overlay
- Hero: CTA buttons stack vertically
- Services: single column
- Work: single column
- Process: 2×2 grid
- Contact: inputs stack
- Footer: 2-col grid

- [ ] **Step 3: Commit**

```bash
git add components/nav/Nav.tsx components/nav/Nav.module.css
git commit -m "feat: mobile nav — hamburger + full-screen overlay"
```

---

## Task 20: Environment variables + Vercel deployment

**Files:**
- Create: `.env.example`
- Modify: `README.md`

- [ ] **Step 1: Create `.env.example`**

```bash
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_sanity_read_token

# Resend (contact form email)
RESEND_API_KEY=your_resend_api_key
```

- [ ] **Step 2: Run full type check**

```bash
npx tsc --noEmit
```

Expected: 0 errors.

- [ ] **Step 3: Run all tests**

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 4: Build for production**

```bash
npm run build
```

Expected: build succeeds with no errors. Note any warnings.

- [ ] **Step 5: Deploy to Vercel**

```bash
npx vercel --prod
```

In Vercel dashboard, add environment variables from `.env.local`:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_TOKEN`
- `RESEND_API_KEY`

Also configure Sanity CORS to allow `https://thetechnovikings.com` and `https://thetechnovikings.vercel.app`.

- [ ] **Step 6: Run Lighthouse on deployed URL**

Open Chrome DevTools → Lighthouse. Run for both Desktop and Mobile.

Targets:
- Performance: 95+
- Accessibility: 95+
- Best Practices: 100
- SEO: 100

If Performance < 95, check: LCP element (likely the H1 or hero), image sizes, font loading.

- [ ] **Step 7: Final commit**

```bash
git add .env.example README.md
git commit -m "chore: env example + deployment checklist complete"
```

---

## Post-launch checklist

- [ ] Replace Sanity stub data (NORDFORGE/VALKYRIE AI/HIMINBJORG) with real client entries: thecleangecko.com, turbomax100.com, pochut-chut.org, esko.ua
- [ ] Set up Resend domain verification for `thetechnovikings.com` so emails send from `noreply@thetechnovikings.com`
- [ ] Add Privacy and Terms stub pages (`app/privacy/page.tsx`, `app/terms/page.tsx`)
- [ ] TODO: Replace ᛉ placeholder logo mark with real SVG when brand mark is ready
- [ ] Add `sameAs` URLs to the JSON-LD Organization schema (LinkedIn, GitHub, etc.) once profiles are set up
