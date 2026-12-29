'use client'

import { footerSectionBgClass } from '@/components/wow/footer/footer-shell-styles'
import { useToastOptional } from '@/components/wow/shared/ToastProvider'
import Link from '@/components/shared/SiteLink'
import { cn } from '@/utils/cn'
import { useLenis } from 'lenis/react'
import { useLocale } from 'next-intl'
import { FormEvent, useEffect, useId, useRef, useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const SUCCESS_MESSAGE = 'Thanks for joining WOW Hub! Please check your inbox to confirm your subscription.'

const mutedText = '!text-[#808080]'

export default function FooterNewsletterSubscribe() {
  const toast = useToastOptional()
  const lenis = useLenis()
  const locale = useLocale()
  const consentId = useId()
  const statusId = useId()
  const emailInputRef = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // While the email field is focused, any intentional page scroll should scroll —
  // blur so the keyboard/viewport/Lenis loop cannot keep reclaiming focus.
  useEffect(() => {
    const blurEmailIfFocused = () => {
      const el = emailInputRef.current
      if (!el || document.activeElement !== el) return
      el.blur()
    }

    const onWheel = () => blurEmailIfFocused()
    const onTouchMove = () => blurEmailIfFocused()
    const onScroll = () => blurEmailIfFocused()

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })

    const unsubLenis = lenis?.on('scroll', blurEmailIfFocused)

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', onScroll, true)
      unsubLenis?.()
    }
  }, [lenis])

  const handleSubscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFieldError('')

    const normalized = email.trim().toLowerCase()

    if (!normalized || !EMAIL_PATTERN.test(normalized)) {
      setFieldError('Please enter a valid email address.')
      return
    }

    if (!consent) {
      setFieldError('Please agree to receive WOW Hub emails before subscribing.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalized,
          consent: true,
          locale,
          website,
        }),
      })

      const data = (await response.json()) as {
        error?: string
        status?: string
        message?: string
      }

      if (!response.ok) {
        const errorText = data.error ?? 'Unable to start your subscription. Please try again.'
        toast?.showToast(errorText, 'error')
        return
      }

      if (data.status === 'already_subscribed') {
        toast?.showToast(data.message ?? 'This email is already subscribed to WOW Hub.', 'error')
        return
      }

      toast?.showToast(SUCCESS_MESSAGE, 'success')
      setEmail('')
      setConsent(false)
    } catch {
      toast?.showToast('Unable to start your subscription. Please try again.', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-3 lg:items-start">
      <p
        className={cn(
          'text-center font-outfit text-xs font-light leading-[1.5] sm:text-sm lg:text-left 2xl:text-base 2xl:leading-[1.6]',
          mutedText,
        )}>
        Ideas, insights and practical ways to grow your business.
      </p>

      <form onSubmit={handleSubscribe} className="relative flex w-full flex-col gap-2 sm:flex-row sm:items-stretch">
        <input
          type="text"
          name="website"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0 opacity-0"
        />

        <input
          ref={emailInputRef}
          type="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (fieldError) setFieldError('')
          }}
          placeholder="hello@email.com"
          aria-label="Email address"
          autoComplete="email"
          inputMode="email"
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={fieldError ? statusId : undefined}
          disabled={isSubmitting}
          className={cn(
            'h-12 min-h-12 min-w-0 flex-1 rounded-radius-sm border px-3 font-outfit text-base font-light sm:h-11 sm:min-h-11 sm:text-sm 2xl:h-14 2xl:min-h-14 2xl:px-4 2xl:text-base',
            'border-[#1515151A] text-secondary placeholder:text-[#808080] focus:outline-none',
            footerSectionBgClass,
            'dark:border-[#EDF0F51A] dark:text-[#F2F2F2]',
            fieldError ? 'border-red-500/70 dark:border-red-400/70' : null,
          )}
        />
        <button
          type="submit"
          disabled={isSubmitting || !consent}
          aria-busy={isSubmitting}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-radius-sm bg-primary px-5 font-outfit text-[10px] font-light uppercase tracking-[0.08em] text-white transition-opacity hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:h-11 sm:px-6 sm:text-xs 2xl:h-14 2xl:px-8 2xl:text-sm">
          {isSubmitting ? 'Subscribing…' : 'Subscribe'}
        </button>
      </form>

      <label
        htmlFor={consentId}
        className={cn(
          'flex w-full cursor-pointer items-start gap-2 text-left font-outfit text-[11px] font-light leading-[1.45] sm:text-xs 2xl:text-sm',
          mutedText,
        )}>
        <input
          id={consentId}
          type="checkbox"
          checked={consent}
          onChange={(event) => {
            setConsent(event.target.checked)
            if (fieldError) setFieldError('')
          }}
          disabled={isSubmitting}
          required
          className="mt-0.5 size-3.5 shrink-0 rounded border border-[#1515151A] accent-primary dark:border-[#EDF0F51A]"
        />
        <span>
          I agree to receive WOW Hub emails and understand I must confirm my subscription. See our{' '}
          <Link href="/policy" className="text-primary underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {fieldError ? (
        <p
          id={statusId}
          role="alert"
          className="w-full text-left font-outfit text-[11px] font-light leading-[1.45] text-red-600 sm:text-xs dark:text-red-400 2xl:text-sm"
        >
          {fieldError}
        </p>
      ) : null}
    </div>
  )
}
