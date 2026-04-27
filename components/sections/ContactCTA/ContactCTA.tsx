'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import RevealOnScroll from '@/components/ui/RevealOnScroll'
import SplitHeading from '@/components/ui/SplitHeading'
import styles from './ContactCTA.module.css'

interface FormState {
  name: string
  email: string
  brief: string
}

export default function ContactCTA() {
  const prefersReduced = useReducedMotion()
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
              <motion.span
                aria-hidden="true"
                initial={{ rotate: 0 }}
                animate={prefersReduced ? { rotate: 0 } : { rotate: 360 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                style={{ display: 'inline-block' }}
              >
                ᛉ
              </motion.span>
            </p>
          </div>
        ) : (
          <>
            <RevealOnScroll>
              <p className={styles.eyebrow}>Ready when you are</p>
              <SplitHeading
                id="contact-heading"
                className={styles.heading}
                accentWords={['sharing.']}
              >
                Let's build something worth sharing.
              </SplitHeading>
              <p className={styles.lead}>
                Tell us a little about your project. We&apos;ll reply within one business day
                with a short plan or a direct line to a partner.
              </p>
            </RevealOnScroll>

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
                <label htmlFor="brief" className={styles.label}>03 · Brief <span style={{ color: 'var(--fg-dim)', fontWeight: 400 }}>(optional)</span></label>
                <textarea
                  id="brief"
                  name="brief"
                  className={styles.textarea}
                  value={form.brief}
                  onChange={handleChange}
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
