'use client'

import { useEffect, useState } from 'react'

import {
  SupportAttachmentPicker,
  revokePendingAttachments,
  type PendingAttachment,
} from '@/components/support/SupportAttachmentPicker'

function conversationIdFromPath(pathname: string): string | null {
  const match = /\/helpdesk\/conversations\/([0-9a-f-]{36})\/?/i.exec(pathname)
  return match?.[1] ?? null
}

export default function HelpdeskAgentAttachments({ enabled }: { enabled: boolean }) {
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [files, setFiles] = useState<PendingAttachment[]>([])
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState<Record<string, number>>({})
  const [status, setStatus] = useState<string | null>(null)

  useEffect(() => {
    const sync = () => setConversationId(conversationIdFromPath(window.location.pathname))
    sync()
    window.addEventListener('popstate', sync)
    const timer = window.setInterval(sync, 800)
    return () => {
      window.removeEventListener('popstate', sync)
      window.clearInterval(timer)
    }
  }, [])

  if (!enabled || !conversationId) return null

  async function sendAttachments() {
    if (!conversationId || files.length === 0 || busy) return
    setBusy(true)
    setError(null)
    setStatus(null)
    try {
      const form = new FormData()
      form.append('conversationId', conversationId)
      form.append('body', note.trim() || 'Attached files.')
      for (const item of files) form.append('file', item.file)

      const result = await new Promise<{ ok: boolean; error?: string }>((resolve) => {
        const xhr = new XMLHttpRequest()
        xhr.open('POST', '/api/helpdesk-agent/attachments')
        xhr.withCredentials = true
        xhr.upload.onprogress = (event) => {
          if (!event.lengthComputable) return
          const percent = Math.round((event.loaded / event.total) * 100)
          setProgress(Object.fromEntries(files.map((item) => [item.id, percent])))
        }
        xhr.onload = () => {
          try {
            const data = JSON.parse(xhr.responseText) as { ok?: boolean; error?: string }
            resolve({ ok: xhr.status >= 200 && xhr.status < 300 && Boolean(data.ok), error: data.error })
          } catch {
            resolve({ ok: false, error: 'Upload failed.' })
          }
        }
        xhr.onerror = () => resolve({ ok: false, error: 'Network error while uploading.' })
        xhr.send(form)
      })

      if (!result.ok) {
        setError(result.error || 'Could not upload attachments.')
        return
      }

      revokePendingAttachments(files)
      setFiles([])
      setNote('')
      setProgress({})
      setStatus('Attachments sent. Refresh the conversation to see them.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <aside className="helpdesk-agent-attach" aria-label="Ticket attachments">
      <h2 className="helpdesk-agent-attach__title">Reply attachments</h2>
      <SupportAttachmentPicker
        files={files}
        onChange={setFiles}
        disabled={busy}
        progress={progress}
        error={error}
      />
      <textarea
        className="helpdesk-agent-attach__note"
        value={note}
        onChange={(event) => setNote(event.target.value)}
        rows={2}
        maxLength={2000}
        placeholder="Optional note with these files"
        disabled={busy}
      />
      <button
        type="button"
        className="helpdesk-agent-attach__send"
        onClick={() => void sendAttachments()}
        disabled={busy || files.length === 0}
      >
        {busy ? 'Uploading…' : 'Send attachments'}
      </button>
      {status ? <p className="helpdesk-agent-attach__status">{status}</p> : null}
    </aside>
  )
}
