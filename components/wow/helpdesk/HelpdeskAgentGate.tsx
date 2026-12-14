'use client'

import { useState, type FormEvent } from 'react'

import { navbarBrandLogo } from '@/components/wow/nav/nav-brand-assets'

/**
 * Temporary agent unlock form for Better Helpdesk until app session auth is wired.
 * Submits HELPDESK_AGENT_TOKEN to set an HttpOnly cookie checked by `identify`.
 */
export default function HelpdeskAgentGate() {
  const [token, setToken] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setError(null)
    try {
      const response = await fetch('/api/helpdesk-agent', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token }),
      })
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null
        setError(data?.error ?? 'Could not sign in.')
        setPending(false)
        return
      }
      window.location.assign('/helpdesk/')
    } catch {
      setError('Could not reach the sign-in endpoint.')
      setPending(false)
    }
  }

  return (
    <main className="helpdesk-agent-gate">
      <form className="helpdesk-agent-gate__card" onSubmit={onSubmit}>
        {/* eslint-disable-next-line @next/next/no-img-element -- brand SVG mark */}
        <img
          src={navbarBrandLogo.light}
          alt="WOW Superagency"
          className="helpdesk-agent-gate__logo helpdesk-agent-gate__logo--light"
          decoding="async"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- brand SVG mark */}
        <img
          src={navbarBrandLogo.dark}
          alt="WOW Superagency"
          className="helpdesk-agent-gate__logo helpdesk-agent-gate__logo--dark"
          decoding="async"
        />
        <p className="helpdesk-agent-gate__eyebrow">Support</p>
        <h1 className="helpdesk-agent-gate__title">Support team sign-in</h1>
        <p className="helpdesk-agent-gate__copy">
          Enter the agent token configured in <code>HELPDESK_AGENT_TOKEN</code>. Replace this gate
          with your real staff login when it is ready.
        </p>
        <label className="helpdesk-agent-gate__label" htmlFor="helpdesk-agent-token">
          Agent token
        </label>
        <input
          id="helpdesk-agent-token"
          className="helpdesk-agent-gate__input"
          type="password"
          autoComplete="current-password"
          value={token}
          onChange={(event) => setToken(event.target.value)}
          required
          minLength={32}
        />
        {error ? <p className="helpdesk-agent-gate__error">{error}</p> : null}
        <button className="helpdesk-agent-gate__submit" type="submit" disabled={pending}>
          {pending ? 'Signing in…' : 'Open inbox'}
        </button>
      </form>
    </main>
  )
}
