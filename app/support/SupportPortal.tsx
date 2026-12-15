'use client'

import { HelpdeskConversations } from 'better-helpdesk/widget'
import { useCallback, useEffect, useState } from 'react'

type Customer = { id: string; email: string; name: string | null }

type MeResponse = {
  ok: boolean
  customer: Customer | null
  identityToken?: string
}

export function SupportPortal() {
  const [loading, setLoading] = useState(true)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [identityToken, setIdentityToken] = useState<string | undefined>()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const refreshMe = useCallback(async () => {
    const response = await fetch('/api/support-auth/me', { cache: 'no-store' })
    const data = (await response.json()) as MeResponse
    setCustomer(data.customer)
    setIdentityToken(data.identityToken)
    setLoading(false)
  }, [])

  useEffect(() => {
    void refreshMe()
  }, [refreshMe])

  async function requestCode(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    setMessage(null)
    try {
      const response = await fetch('/api/support-auth/request-code', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, name: name || undefined }),
      })
      const data = (await response.json()) as { ok: boolean; error?: string; message?: string }
      if (!response.ok || !data.ok) {
        setError(data.error || 'Could not send verification code.')
        return
      }
      setMessage(data.message || 'Check your email for a 6-digit code.')
      setStep('code')
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function verifyCode(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const response = await fetch('/api/support-auth/verify', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, code }),
      })
      const data = (await response.json()) as {
        ok: boolean
        error?: string
        customer?: Customer
      }
      if (!response.ok || !data.ok || !data.customer) {
        setError(data.error || 'Invalid verification code.')
        return
      }
      await refreshMe()
      setStep('email')
      setCode('')
      setMessage(null)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    setBusy(true)
    try {
      await fetch('/api/support-auth/logout', { method: 'POST' })
      setCustomer(null)
      setIdentityToken(undefined)
      setStep('email')
    } finally {
      setBusy(false)
    }
  }

  if (loading) {
    return <p className="support-auth__status">Checking your session…</p>
  }

  if (!customer) {
    return (
      <section className="support-auth" aria-label="Verify email">
        <h2 className="support-auth__title">Verify your email to continue</h2>
        <p className="support-auth__lede">
          Enter your email to create a ticket or open previous conversations. We will send a 6-digit
          code — no password required.
        </p>

        {step === 'email' ? (
          <form className="support-auth__form" onSubmit={requestCode}>
            <label className="support-auth__label" htmlFor="support-name">
              Name <span className="support-auth__optional">(optional)</span>
            </label>
            <input
              id="support-name"
              className="support-auth__input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              maxLength={120}
            />

            <label className="support-auth__label" htmlFor="support-email">
              Email
            </label>
            <input
              id="support-email"
              className="support-auth__input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
            />

            <button className="support-auth__submit" type="submit" disabled={busy}>
              {busy ? 'Sending…' : 'Send verification code'}
            </button>
          </form>
        ) : (
          <form className="support-auth__form" onSubmit={verifyCode}>
            <p className="support-auth__hint">
              Code sent to <strong>{email}</strong>
            </p>
            <label className="support-auth__label" htmlFor="support-code">
              6-digit code
            </label>
            <input
              id="support-code"
              className="support-auth__input support-auth__input--code"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              autoComplete="one-time-code"
              aria-describedby="support-code-help"
            />
            <p id="support-code-help" className="support-auth__help">
              Expires in 5 minutes. Single use only.
            </p>

            <button className="support-auth__submit" type="submit" disabled={busy || code.length !== 6}>
              {busy ? 'Verifying…' : 'Verify and continue'}
            </button>
            <button
              type="button"
              className="support-auth__linkish"
              disabled={busy}
              onClick={() => {
                setStep('email')
                setCode('')
                setError(null)
              }}
            >
              Use a different email
            </button>
          </form>
        )}

        {message ? <p className="support-auth__message">{message}</p> : null}
        {error ? (
          <p className="support-auth__error" role="alert">
            {error}
          </p>
        ) : null}
      </section>
    )
  }

  return (
    <section className="support-portal" aria-label="Your support tickets">
      <div className="support-portal__bar">
        <p className="support-portal__identity">
          Signed in as <strong>{customer.email}</strong>
        </p>
        <button type="button" className="support-portal__signout" onClick={signOut} disabled={busy}>
          Sign out
        </button>
      </div>
      <p className="support-portal__hint">
        Create a new ticket or open an existing conversation below. Messages are text-only — file
        attachments are disabled.
      </p>
      <div className="support-page__panel">
        <HelpdeskConversations
          inbox="support"
          locale="en"
          api="/api/helpdesk"
          theme="auto"
          identityToken={identityToken}
        />
      </div>
    </section>
  )
}
