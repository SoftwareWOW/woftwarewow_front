'use client'

import { useState } from 'react'

type HelpArticleActionsProps = {
  slug: string
  canonicalUrl: string
}

export function HelpArticleActions({ slug, canonicalUrl }: HelpArticleActionsProps) {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null)
  const [pending, setPending] = useState(false)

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
    try {
      const response = await fetch('/api/help/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, value }),
      })
      if (response.ok) setFeedback(value)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="help-kb-article-actions">
      <button type="button" className="help-kb-copy" onClick={() => void copyLink()}>
        {copied ? 'Link copied' : 'Copy article link'}
      </button>
      <div className="help-kb-helpful" role="group" aria-labelledby="help-kb-helpful-label">
        <p id="help-kb-helpful-label">Was this article helpful?</p>
        {feedback ? (
          <p className="help-kb-helpful__thanks" role="status">
            {feedback === 'yes' ? 'Thanks for letting us know.' : 'Thanks, we will improve this.'}
          </p>
        ) : (
          <div className="help-kb-helpful__buttons">
            <button type="button" onClick={() => void sendFeedback('yes')} disabled={pending}>
              Yes
            </button>
            <button type="button" onClick={() => void sendFeedback('no')} disabled={pending}>
              No
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
