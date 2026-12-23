'use client'

import { useEffect, useState } from 'react'

import {
  SupportAttachmentPicker,
  revokePendingAttachments,
  type PendingAttachment,
} from '@/components/support/SupportAttachmentPicker'
import {
  attachmentIconLabel,
  attachmentTypeLabel,
  formatAttachmentSize,
  groupAttachmentsByMessage,
  isPreviewableImage,
} from '@/lib/helpdesk-attachment-limits'

type AgentAttachment = {
  id: string
  messageId: string | null
  filename: string
  contentType: string
  size: number
}

type AgentMessage = {
  id: string
  body: string
  authorType?: string
}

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
  const [messages, setMessages] = useState<AgentMessage[]>([])
  const [attachments, setAttachments] = useState<AgentAttachment[]>([])
  const [open, setOpen] = useState(false)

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

  useEffect(() => {
    if (!conversationId) {
      setMessages([])
      setAttachments([])
      return
    }

    let cancelled = false
    let loading = false
    const load = async () => {
      if (loading) return
      loading = true
      try {
        const response = await fetch(`/api/helpdesk/agent/conversations/${conversationId}`, {
          credentials: 'include',
          cache: 'no-store',
        })
        const data = (await response.json()) as {
          messages?: AgentMessage[]
          attachments?: AgentAttachment[]
        }
        if (cancelled || !response.ok) return
        setMessages(data.messages ?? [])
        setAttachments(
          (data.attachments ?? []).map((file) => ({
            id: file.id,
            messageId: file.messageId,
            filename: file.filename,
            contentType: file.contentType,
            size: file.size,
          })),
        )
      } catch {
        if (!cancelled) {
          setMessages([])
          setAttachments([])
        }
      } finally {
        loading = false
      }
    }

    void load()
    const timer = window.setInterval(() => void load(), 12000)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [conversationId, status])

  useEffect(() => {
    setOpen(false)
  }, [conversationId])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  if (!conversationId) return null

  const grouped = groupAttachmentsByMessage(messages, attachments)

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
      setStatus('Attachments sent.')
      window.location.reload()
    } finally {
      setBusy(false)
    }
  }

  const pendingCount = files.length
  const toggleLabel =
    attachments.length > 0
      ? `Attachments (${attachments.length})`
      : pendingCount > 0
        ? `Attachments (${pendingCount} selected)`
        : 'Attachments'

  return (
    <>
      {open ? null : (
        <button
          type="button"
          className="helpdesk-agent-attach-toggle"
          aria-expanded="false"
          aria-controls="helpdesk-agent-attach-panel"
          onClick={() => setOpen(true)}
        >
          {toggleLabel}
        </button>
      )}
      <aside
        id="helpdesk-agent-attach-panel"
        className="helpdesk-agent-attach"
        aria-label="Ticket attachments"
        hidden={!open}
      >
      <div className="helpdesk-agent-attach__bar">
        <h2 className="helpdesk-agent-attach__title">Conversation attachments</h2>
        <button
          type="button"
          className="helpdesk-agent-attach__close"
          aria-expanded="true"
          aria-controls="helpdesk-agent-attach-panel"
          onClick={() => setOpen(false)}
        >
          Close
        </button>
      </div>
      {attachments.length === 0 ? (
        <p className="helpdesk-agent-attach__status">No attachments on this ticket yet.</p>
      ) : (
        <div className="helpdesk-agent-attach__thread">
          {messages.map((message) => {
            const owned = grouped.get(message.id) ?? []
            if (owned.length === 0) return null
            return (
              <section key={message.id} className="helpdesk-agent-attach__group">
                <p className="helpdesk-agent-attach__owner">
                  {message.authorType === 'agent' ? 'Support reply' : 'Customer message'}
                </p>
                <ul className="support-attach__list">
                  {owned.map((file) => {
                    const href = `/api/helpdesk/agent/conversations/${encodeURIComponent(conversationId)}/attachments/${encodeURIComponent(file.id)}`
                    return (
                      <li key={file.id} className="support-attach__item">
                        {isPreviewableImage(file.contentType) ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img className="support-attach__preview" src={href} alt={file.filename} />
                        ) : (
                          <span className="support-attach__icon" aria-hidden="true">
                            {attachmentIconLabel(file.contentType, file.filename)}
                          </span>
                        )}
                        <span className="support-attach__meta">
                          <span className="support-attach__name">{file.filename}</span>
                          <span className="support-attach__size">
                            {attachmentTypeLabel(file.contentType, file.filename)} ·{' '}
                            {formatAttachmentSize(file.size)}
                          </span>
                        </span>
                        <a className="support-attach__download" href={href}>
                          Download
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>
      )}

      {enabled ? (
        <>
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
        </>
      ) : null}
      {status ? <p className="helpdesk-agent-attach__status">{status}</p> : null}
    </aside>
    </>
  )
}
