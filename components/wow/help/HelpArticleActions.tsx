'use client'

import { useState } from 'react'

import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'

type HelpArticleActionsProps = {
  slug: string
  canonicalUrl: string
  locale: Locale
  copy: HelpCenterCopy
}

export function HelpArticleActions({ slug, canonicalUrl, locale, copy }: HelpArticleActionsProps) {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null)
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(canonicalUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  async function sendFeedback(value: 'yes' | 'no') {
    if (pending || feedback) return
    setPending(true)
    setFailed(false)
    try {
      const response = await fetch('/api/help/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, value, locale }),
      })
      if (response.ok) setFeedback(value)
      else setFailed(true)
    } catch {
      setFailed(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="help-kb-article-actions">
      <button type="button" className="help-kb-copy" onClick={() => void copyLink()}>
        {copied ? copy.linkCopied : copy.copyLink}
      </button>
      <div className="help-kb-helpful" role="group" aria-labelledby="help-kb-helpful-label">
        <p id="help-kb-helpful-label">{copy.helpfulQuestion}</p>
        {feedback ? (
          <p className="help-kb-helpful__thanks" role="status">
            {feedback === 'yes' ? copy.thanksYes : copy.thanksNo}
          </p>
        ) : (
          <div className="help-kb-helpful__buttons">
            <button type="button" onClick={() => void sendFeedback('yes')} disabled={pending}>
              {copy.yes}
            </button>
            <button type="button" onClick={() => void sendFeedback('no')} disabled={pending}>
              {copy.no}
            </button>
          </div>
        )}
        {failed ? (
          <p className="help-kb-helpful__thanks" role="alert">
            {copy.feedbackFailed}
          </p>
        ) : null}
      </div>
    </div>
  )
}
