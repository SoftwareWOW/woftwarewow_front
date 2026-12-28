'use client'

import {
  DIVISION_SWITCHER_LABELS,
  DIVISION_SWITCHER_ORDER,
} from '@/components/wow/nav/WowDivisionBrandSwitcher'
import ButtonComponent from '@/components/wow/shared/ButtonComponent'
import { WowLabel } from '@/components/wow/shared/WowTypography'
import { WowDivisionLogo } from '@/components/wow/nav/WowDivisionLogo'
import type { DivisionId } from '@/components/wow/nav/nav-brand-assets'
import {
  SupportAttachmentPicker,
  revokePendingAttachments,
  uploadAttachmentWithProgress,
  type PendingAttachment,
} from '@/components/support/SupportAttachmentPicker'
import {
  attachmentIconLabel,
  attachmentTypeLabel,
  formatAttachmentSize,
  isPreviewableImage,
} from '@/lib/helpdesk-attachment-limits'
import type { Locale } from '@/i18n/config'
import type { SupportPortalCopy } from '@/i18n/types'
import { fillCopy } from '@/lib/help-kb/locale'
import { supportErrorText } from '@/lib/support-errors'
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react'

type Customer = { id: string; email: string; name: string | null }

type TicketSummary = {
  id: string
  reference: string
  subject: string
  status: string
  statusLabel: string
  createdAt: string
  updatedAt: string
  unread: boolean
}

type TicketAttachment = {
  id: string
  messageId: string | null
  filename: string
  contentType: string
  size: number
}

type TicketMessage = {
  id: string
  body: string
  createdAt: string
  from: 'customer' | 'agent'
  authorName: string | null
  attachments?: TicketAttachment[]
}

type TicketDetail = TicketSummary & {
  messages: TicketMessage[]
  attachmentsEnabled?: boolean
}

type Tab = 'create' | 'tickets'

type SupportDivisionOption =
  | { kind: 'text'; value: string; label: 'generalSupport' | 'notSure' }
  | { kind: 'division'; value: string; divisionId: DivisionId }

/** Saved as the reply text when a customer sends only files. Staff read it, so it stays in English. */
const FILES_ONLY_REPLY = 'Attached files.'

/** Same logo assets as Superagency header Divisions, then portal extras. `value` is saved on the ticket for staff. */
const SUPPORT_DIVISION_OPTIONS: SupportDivisionOption[] = [
  ...DIVISION_SWITCHER_ORDER.map(
    (id): SupportDivisionOption => ({
      kind: 'division',
      value: DIVISION_SWITCHER_LABELS[id],
      divisionId: id,
    }),
  ),
  { kind: 'text', value: 'General Support', label: 'generalSupport' },
  { kind: 'text', value: 'Not Sure', label: 'notSure' },
]

function formatDate(value: string, locale: Locale) {
  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value))
  } catch {
    return value
  }
}

/** Every file counts from 0%; a finished file leaves the map and shows its size again. */
function startProgress(files: PendingAttachment[]): Record<string, number> {
  return Object.fromEntries(files.map((item) => [item.id, 0]))
}

function withoutProgress(progress: Record<string, number>, id: string): Record<string, number> {
  return Object.fromEntries(Object.entries(progress).filter(([key]) => key !== id))
}

export function SupportPortal({ locale, copy }: { locale: Locale; copy: SupportPortalCopy }) {
  const errorText = useCallback(
    (message: string | undefined, fallback: keyof SupportPortalCopy['errors']) =>
      supportErrorText(message, fallback, copy.errors, locale),
    [copy, locale],
  )
  const [loading, setLoading] = useState(true)
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [step, setStep] = useState<'email' | 'code'>('email')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const [tab, setTab] = useState<Tab>('create')
  const [fullName, setFullName] = useState('')
  const [division, setDivision] = useState('')
  const [divisionOpen, setDivisionOpen] = useState(false)
  const [subject, setSubject] = useState('')
  const [ticketBody, setTicketBody] = useState('')
  const [ticketFiles, setTicketFiles] = useState<PendingAttachment[]>([])
  const [ticketProgress, setTicketProgress] = useState<Record<string, number>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<{
    id: string
    reference: string
    warning?: string
  } | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const divisionMenuRef = useRef<HTMLDivElement>(null)
  const divisionListRef = useRef<HTMLUListElement>(null)
  const createScrollRef = useRef<HTMLDivElement>(null)
  const ticketMessageRef = useRef<HTMLTextAreaElement>(null)
  const touchScrollYRef = useRef<number | null>(null)

  const [tickets, setTickets] = useState<TicketSummary[]>([])
  const [ticketsLoading, setTicketsLoading] = useState(false)
  const [ticketsError, setTicketsError] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [detail, setDetail] = useState<TicketDetail | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [reply, setReply] = useState('')
  const [replyOpen, setReplyOpen] = useState(false)
  const [replyBusy, setReplyBusy] = useState(false)
  const [replyError, setReplyError] = useState<string | null>(null)
  const [replyFiles, setReplyFiles] = useState<PendingAttachment[]>([])
  const [replyProgress, setReplyProgress] = useState<Record<string, number>>({})
  const [pendingReplyUpload, setPendingReplyUpload] = useState<{
    ticketId: string
    messageId: string
  } | null>(null)
  const threadEndRef = useRef<HTMLDivElement>(null)
  const threadScrollRef = useRef<HTMLDivElement>(null)
  const replyTextareaRef = useRef<HTMLTextAreaElement>(null)
  const stickToBottomRef = useRef(true)
  const formId = useId()

  useEffect(() => {
    if (!divisionOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (!divisionMenuRef.current?.contains(event.target as Node)) {
        setDivisionOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDivisionOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [divisionOpen])

  /** While open: scroll dropdown first, then create form, then page. */
  useEffect(() => {
    if (!divisionOpen) return

    const applyScrollDelta = (deltaY: number) => {
      let remaining = deltaY
      if (remaining === 0) return

      const menu = divisionListRef.current
      if (menu) {
        const before = menu.scrollTop
        menu.scrollTop = before + remaining
        remaining -= menu.scrollTop - before
        if (remaining === 0) return
      }

      const form = createScrollRef.current
      if (form) {
        const before = form.scrollTop
        form.scrollTop = before + remaining
        remaining -= form.scrollTop - before
        if (remaining === 0) return
      }

      const scrollingEl =
        document.scrollingElement ?? document.documentElement
      const before = scrollingEl.scrollTop
      scrollingEl.scrollTop = before + remaining
    }

    const onWheel = (event: WheelEvent) => {
      let deltaY = event.deltaY
      if (event.deltaMode === 1) deltaY *= 16
      else if (event.deltaMode === 2) deltaY *= window.innerHeight
      event.preventDefault()
      applyScrollDelta(deltaY)
    }

    const onTouchStart = (event: TouchEvent) => {
      touchScrollYRef.current = event.touches[0]?.clientY ?? null
    }

    const onTouchMove = (event: TouchEvent) => {
      const currentY = event.touches[0]?.clientY
      const lastY = touchScrollYRef.current
      if (currentY == null || lastY == null) return
      const deltaY = lastY - currentY
      touchScrollYRef.current = currentY
      if (deltaY === 0) return
      event.preventDefault()
      applyScrollDelta(deltaY)
    }

    const onTouchEnd = () => {
      touchScrollYRef.current = null
    }

    document.addEventListener('wheel', onWheel, { passive: false })
    document.addEventListener('touchstart', onTouchStart, { passive: true })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    document.addEventListener('touchend', onTouchEnd)
    document.addEventListener('touchcancel', onTouchEnd)
    return () => {
      document.removeEventListener('wheel', onWheel)
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('touchend', onTouchEnd)
      document.removeEventListener('touchcancel', onTouchEnd)
      touchScrollYRef.current = null
    }
  }, [divisionOpen])

  const firstName = customer?.name?.trim().split(/\s+/)[0] ?? ''
  const selectedDivision = SUPPORT_DIVISION_OPTIONS.find((option) => option.value === division)

  const statusText = (ticket: TicketSummary) =>
    copy.statuses[ticket.status as keyof SupportPortalCopy['statuses']] ?? ticket.statusLabel
  const fileLabel = (label: string) =>
    ({ FILE: copy.attachments.fileIcon, File: copy.attachments.file, Text: copy.attachments.text })[label] ?? label

  const scrollToLatest = useCallback((behavior: ScrollBehavior = 'smooth') => {
    const scroller = threadScrollRef.current
    const end = threadEndRef.current
    if (scroller) {
      if (behavior === 'auto') {
        scroller.scrollTop = scroller.scrollHeight
        return
      }
      end?.scrollIntoView({ behavior, block: 'end' })
      return
    }
    end?.scrollIntoView({ behavior, block: 'end' })
  }, [])

  const onThreadScroll = useCallback(() => {
    const el = threadScrollRef.current
    if (!el) return
    stickToBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 96
  }, [])

  const refreshMe = useCallback(async () => {
    try {
      const response = await fetch('/api/support-auth/me', { cache: 'no-store' })
      const data = (await response.json()) as { ok: boolean; customer: Customer | null }
      setCustomer(data.customer)
      if (data.customer?.name) setFullName(data.customer.name)
    } catch {
      setCustomer(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadTickets = useCallback(async () => {
    setTicketsLoading(true)
    setTicketsError(null)
    try {
      const response = await fetch('/api/support-tickets', { cache: 'no-store' })
      const data = (await response.json()) as {
        ok: boolean
        tickets?: TicketSummary[]
        attachmentsEnabled?: boolean
        error?: string
      }
      if (!response.ok || !data.ok) {
        setTicketsError(errorText(data.error, 'loadTickets'))
        setTickets([])
        return
      }
      setTickets(data.tickets ?? [])
    } catch {
      setTicketsError(copy.errors.networkTickets)
    } finally {
      setTicketsLoading(false)
    }
  }, [copy, errorText])

  useEffect(() => {
    void refreshMe()
  }, [refreshMe])

  useEffect(() => {
    if (customer) void loadTickets()
  }, [customer, tab, activeId, loadTickets])

  useEffect(() => {
    if (!activeId || detailLoading || !detail) return
    if (!stickToBottomRef.current) return
    scrollToLatest(detail.messages.length <= 1 ? 'auto' : 'smooth')
  }, [activeId, detailLoading, detail?.messages.length, scrollToLatest])

  useEffect(() => {
    if (!replyOpen) return
    const id = window.requestAnimationFrame(() => replyTextareaRef.current?.focus())
    return () => window.cancelAnimationFrame(id)
  }, [replyOpen])

  useEffect(() => {
    const fields = [ticketMessageRef.current, replyOpen ? replyTextareaRef.current : null]
    const maxHeight = Math.round(window.innerHeight * 0.4)
    for (const field of fields) {
      if (!field) continue
      field.style.height = 'auto'
      const nextHeight = Math.min(field.scrollHeight, maxHeight)
      field.style.height = `${nextHeight}px`
      field.style.overflowY = field.scrollHeight > maxHeight ? 'auto' : 'hidden'
    }
  }, [ticketBody, reply, replyOpen, customer, tab])

  async function requestCode(event: FormEvent) {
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
        setError(errorText(data.error, 'sendCode'))
        return
      }
      setMessage(copy.codeSentNotice)
      setStep('code')
    } catch {
      setError(copy.errors.network)
    } finally {
      setBusy(false)
    }
  }

  async function verifyCode(event: FormEvent) {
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
        setError(errorText(data.error, 'invalidCode'))
        return
      }
      await refreshMe()
      setStep('email')
      setCode('')
      setMessage(null)
    } catch {
      setError(copy.errors.network)
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    setBusy(true)
    try {
      await fetch('/api/support-auth/logout', { method: 'POST' })
      setCustomer(null)
      setTickets([])
      setDetail(null)
      setActiveId(null)
      setConfirmation(null)
      setTab('create')
      setStep('email')
    } finally {
      setBusy(false)
    }
  }

  async function uploadTicketFiles(ticketId: string, files: PendingAttachment[]) {
    setTicketProgress(startProgress(files))
    for (const [index, item] of files.entries()) {
      const uploaded = await uploadAttachmentWithProgress(
        `/api/support-tickets/${encodeURIComponent(ticketId)}/attachments`,
        item.file,
        undefined,
        (percent) => setTicketProgress((prev) => ({ ...prev, [item.id]: percent })),
      )
      setTicketProgress((prev) => (uploaded.ok ? withoutProgress(prev, item.id) : {}))
      if (!uploaded.ok) {
        // A retry must not send the finished files again.
        revokePendingAttachments(files.slice(0, index))
        setTicketFiles(files.slice(index))
        return errorText(uploaded.error, 'ticketFile')
      }
    }
    return null
  }

  function resetTicketForm() {
    setDivision('')
    setSubject('')
    setTicketBody('')
    revokePendingAttachments(ticketFiles)
    setTicketFiles([])
    setTicketProgress({})
    setSubmitError(null)
  }

  async function finishTicketSubmit(ticket: { id: string; reference: string }) {
    setConfirmation({ id: ticket.id, reference: ticket.reference })
    resetTicketForm()
    void loadTickets()
  }

  async function retryTicketAttachments() {
    if (!confirmation?.id || ticketFiles.length === 0 || submitting) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      const warning = await uploadTicketFiles(confirmation.id, ticketFiles)
      if (warning) {
        setSubmitError(warning)
        setConfirmation({ id: confirmation.id, reference: confirmation.reference, warning })
        return
      }
      await finishTicketSubmit({ id: confirmation.id, reference: confirmation.reference })
    } catch {
      const warning = copy.errors.network
      setSubmitError(warning)
      setConfirmation({ id: confirmation.id, reference: confirmation.reference, warning })
    } finally {
      setSubmitting(false)
    }
  }

  async function submitTicket(event: FormEvent) {
    event.preventDefault()
    if (submitting) return
    if (!division) {
      setSubmitError(copy.errors.chooseDivision)
      return
    }
    setSubmitting(true)
    setSubmitError(null)
    setConfirmation(null)
    setTicketProgress(startProgress(ticketFiles))
    try {
      const message = `Division: ${division}\n\n${ticketBody}`
      const response = await fetch('/api/support-tickets', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          subject,
          message,
        }),
      })
      const data = (await response.json()) as {
        ok: boolean
        error?: string
        ticket?: { id: string; reference: string }
      }
      if (!response.ok || !data.ok || !data.ticket) {
        setSubmitError(errorText(data.error, 'submitTicket'))
        return
      }
      if (ticketFiles.length > 0) {
        const warning = await uploadTicketFiles(data.ticket.id, ticketFiles)
        if (warning) {
          setSubmitError(warning)
          setConfirmation({ id: data.ticket.id, reference: data.ticket.reference, warning })
          return
        }
      }
      await finishTicketSubmit(data.ticket)
    } catch {
      setSubmitError(copy.errors.network)
    } finally {
      setSubmitting(false)
      setTicketProgress({})
    }
  }

  // Email links carry ?ticket=<id>; open that conversation once the customer is signed in.
  useEffect(() => {
    if (!customer) return
    const url = new URL(window.location.href)
    const ticketId = url.searchParams.get('ticket')
    if (!ticketId) return
    url.searchParams.delete('ticket')
    window.history.replaceState(null, '', url)
    setTab('tickets')
    void openTicket(ticketId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customer])

  async function openTicket(id: string, options?: { preserveComposer?: boolean }) {
    setActiveId(id)
    setDetail(null)
    setDetailLoading(true)
    if (!options?.preserveComposer) {
      setReply('')
      setReplyOpen(false)
      setReplyError(null)
      setPendingReplyUpload(null)
    }
    stickToBottomRef.current = true
    try {
      const response = await fetch(`/api/support-tickets/${encodeURIComponent(id)}`, {
        cache: 'no-store',
      })
      const data = (await response.json()) as {
        ok: boolean
        ticket?: TicketDetail
        error?: string
      }
      if (!response.ok || !data.ok || !data.ticket) {
        setReplyError(errorText(data.error, 'openTicket'))
        return
      }
      setDetail(data.ticket)
    } catch {
      setReplyError(copy.errors.networkOpen)
    } finally {
      setDetailLoading(false)
    }
  }

  async function uploadReplyAttachments(
    ticketId: string,
    messageId: string,
    files: PendingAttachment[],
  ) {
    setReplyProgress(startProgress(files))
    for (const [index, item] of files.entries()) {
      const uploaded = await uploadAttachmentWithProgress(
        `/api/support-tickets/${encodeURIComponent(ticketId)}/attachments`,
        item.file,
        messageId,
        (percent) => setReplyProgress((prev) => ({ ...prev, [item.id]: percent })),
      )
      setReplyProgress((prev) => (uploaded.ok ? withoutProgress(prev, item.id) : {}))
      if (!uploaded.ok) {
        revokePendingAttachments(files.slice(0, index))
        setReplyFiles(files.slice(index))
        return errorText(uploaded.error, 'replyFile')
      }
    }
    return null
  }

  async function sendReply(event: FormEvent) {
    event.preventDefault()
    const retryingAttachments =
      Boolean(pendingReplyUpload && pendingReplyUpload.ticketId === activeId && replyFiles.length > 0)
    if (!activeId || replyBusy || (!retryingAttachments && !reply.trim() && replyFiles.length === 0)) {
      return
    }
    setReplyBusy(true)
    setReplyError(null)
    try {
      let messageId = retryingAttachments ? pendingReplyUpload?.messageId ?? null : null
      if (!messageId) {
        const response = await fetch(
          `/api/support-tickets/${encodeURIComponent(activeId)}/messages`,
          {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ body: reply.trim() || FILES_ONLY_REPLY }),
          },
        )
        const data = (await response.json()) as {
          ok: boolean
          message?: TicketMessage
          error?: string
        }
        if (!response.ok || !data.ok || !data.message) {
          setReplyError(errorText(data.error, 'sendReply'))
          return
        }
        messageId = data.message.id
      }
      if (replyFiles.length > 0) {
        const warning = await uploadReplyAttachments(activeId, messageId, replyFiles)
        if (warning) {
          setPendingReplyUpload({ ticketId: activeId, messageId })
          setReplyError(warning)
          setReplyOpen(true)
          void openTicket(activeId, { preserveComposer: true })
          return
        }
      }
      stickToBottomRef.current = true
      setReply('')
      setPendingReplyUpload(null)
      revokePendingAttachments(replyFiles)
      setReplyFiles([])
      setReplyProgress({})
      setReplyOpen(false)
      void openTicket(activeId)
      void loadTickets()
      requestAnimationFrame(() => scrollToLatest('smooth'))
    } catch {
      setReplyError(copy.errors.network)
    } finally {
      setReplyBusy(false)
    }
  }

  if (loading) {
    return (
      <section className="support-shell-panel">
        <p className="support-auth__status">{copy.checkingSession}</p>
      </section>
    )
  }

  if (!customer) {
    return (
      <section className="support-shell-panel support-auth" aria-label={copy.login}>
        <h2 className="support-auth__title">{copy.login}</h2>
        {step === 'email' ? (
          <form className="support-auth__form" onSubmit={requestCode}>
            <label className="support-auth__label" htmlFor={`${formId}-name`}>
              {copy.fullName} <span className="support-auth__optional">{copy.optional}</span>
            </label>
            <input
              id={`${formId}-name`}
              className="support-auth__input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              maxLength={120}
              placeholder={copy.fullNamePlaceholder}
            />
            <label className="support-auth__label" htmlFor={`${formId}-email`}>
              {copy.email}
            </label>
            <input
              id={`${formId}-email`}
              className="support-auth__input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
              placeholder={copy.emailPlaceholder}
            />
            <button className="support-auth__submit" type="submit" disabled={busy}>
              {busy ? copy.sending : copy.sendCode}
            </button>
          </form>
        ) : (
          <form className="support-auth__form" onSubmit={verifyCode}>
            <p className="support-auth__hint">
              {copy.codeSentTo} <strong>{email}</strong>
            </p>
            <label className="support-auth__label" htmlFor={`${formId}-code`}>
              {copy.codeLabel}
            </label>
            <input
              id={`${formId}-code`}
              className="support-auth__input support-auth__input--code"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              autoComplete="one-time-code"
            />
            <button
              className="support-auth__submit"
              type="submit"
              disabled={busy || code.length !== 6}
            >
              {busy ? copy.verifying : copy.verify}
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
              {copy.differentEmail}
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
    <section className="support-portal" aria-label={copy.portalLabel}>
      <div className="support-portal__top">
        <div className="support-portal__tabs" role="tablist" aria-label={copy.sectionsLabel}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'create'}
            className={`support-portal__tab${tab === 'create' ? ' is-active' : ''}`}
            onClick={() => {
              setTab('create')
              setActiveId(null)
              setDetail(null)
            }}
          >
            {copy.createTicket}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tickets'}
            className={`support-portal__tab${tab === 'tickets' ? ' is-active' : ''}`}
            onClick={() => {
              setTab('tickets')
              setConfirmation(null)
            }}
          >
            {copy.myTickets}
          </button>
        </div>
        <div className="support-portal__bar">
          <p className="support-portal__identity">{customer.email}</p>
          <button type="button" className="support-portal__signout" onClick={signOut} disabled={busy}>
            {copy.signOut}
          </button>
        </div>
      </div>

      <div className="support-portal__body">
        {tab === 'create' ? (
          <div className="support-create" role="tabpanel" ref={createScrollRef}>
            {confirmation ? (
              <div className="support-confirm" role="status">
                <h2 className="support-confirm__title">{copy.ticketSubmitted}</h2>
                <p className="support-confirm__ref">
                  {copy.reference} <strong>{confirmation.reference}</strong>
                </p>
                {confirmation.warning ? (
                  <p className="support-auth__error" role="alert">
                    {confirmation.warning}
                  </p>
                ) : null}
                <div className="support-confirm__actions">
                  {confirmation.warning && ticketFiles.length > 0 ? (
                    <button
                      type="button"
                      className="support-auth__submit"
                      onClick={() => void retryTicketAttachments()}
                      disabled={submitting}
                    >
                      {submitting ? copy.retrying : copy.retryAttachments}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="support-auth__submit"
                    onClick={async () => {
                      setConfirmation(null)
                      setTab('tickets')
                      await loadTickets()
                    }}
                  >
                    {copy.viewMyTickets}
                  </button>
                  <button
                    type="button"
                    className="support-btn-secondary"
                    onClick={() => {
                      setConfirmation(null)
                      resetTicketForm()
                    }}
                  >
                    {copy.createAnother}
                  </button>
                  <button
                    type="button"
                    className="support-btn-ghost"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(confirmation.reference)
                      } catch {
                        /* ignore */
                      }
                    }}
                  >
                    {copy.copyReference}
                  </button>
                </div>
              </div>
            ) : (
              <form className="support-create__form" onSubmit={submitTicket}>
                <header className="support-create__intro">
                  <WowLabel>{copy.ticketLabel}</WowLabel>
                  <h2 className="support-create__title">
                    {firstName ? fillCopy(copy.introNamed, { name: firstName }) : copy.intro} <em>{copy.introEmphasis}</em>
                  </h2>
                  <p className="support-create__lead">
                    {copy.introLead}
                  </p>
                </header>

                <div className="support-create__field">
                  <label className="support-auth__label" htmlFor={`${formId}-full-name`}>
                    {copy.ticketFullName}
                  </label>
                  <input
                    id={`${formId}-full-name`}
                    className="support-auth__input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoComplete="name"
                    maxLength={120}
                    placeholder={copy.fullNamePlaceholder}
                  />
                </div>

                <div className="support-create__field">
                  <label className="support-auth__label" htmlFor={`${formId}-ro-email`}>
                    {copy.emailAddress}
                  </label>
                  <input
                    id={`${formId}-ro-email`}
                    className="support-auth__input"
                    value={customer.email}
                    readOnly
                    aria-readonly="true"
                  />
                </div>

                <div className="support-create__field support-create__field--wide">
                  <span className="support-auth__label" id={`${formId}-division-label`}>
                    {copy.division}
                  </span>
                  <div className="support-division" ref={divisionMenuRef}>
                    <button
                      id={`${formId}-division`}
                      type="button"
                      className="support-auth__input support-division__trigger"
                      aria-haspopup="listbox"
                      aria-expanded={divisionOpen}
                      aria-labelledby={`${formId}-division-label`}
                      onClick={() => setDivisionOpen((open) => !open)}
                    >
                      <span className="support-division__value">
                        {selectedDivision?.kind === 'division' ? (
                          <WowDivisionLogo
                            divisionId={selectedDivision.divisionId}
                            variant="menu"
                            size="sm"
                            className="h-[18px] w-auto max-w-[min(100%,220px)]"
                          />
                        ) : selectedDivision?.kind === 'text' ? (
                          copy[selectedDivision.label]
                        ) : (
                          <span className="support-division__placeholder">{copy.selectDivision}</span>
                        )}
                      </span>
                    </button>
                    {divisionOpen ? (
                      <ul
                        ref={divisionListRef}
                        className="support-division__menu"
                        role="listbox"
                        aria-labelledby={`${formId}-division-label`}
                      >
                        {SUPPORT_DIVISION_OPTIONS.map((option) => {
                          const selected = option.value === division
                          return (
                            <li key={option.value} role="presentation">
                              <button
                                type="button"
                                role="option"
                                aria-selected={selected}
                                className={`support-division__option${selected ? ' is-selected' : ''}`}
                                onClick={() => {
                                  setDivision(option.value)
                                  setDivisionOpen(false)
                                  setSubmitError(null)
                                }}
                              >
                                {option.kind === 'division' ? (
                                  <WowDivisionLogo
                                    divisionId={option.divisionId}
                                    variant="menu"
                                    size="sm"
                                    className="h-[18px] w-auto max-w-[min(100%,220px)]"
                                  />
                                ) : (
                                  copy[option.label]
                                )}
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    ) : null}
                  </div>
                </div>

                <div className="support-create__field support-create__field--wide">
                  <label className="support-auth__label" htmlFor={`${formId}-subject`}>
                    {copy.subject}
                  </label>
                  <input
                    id={`${formId}-subject`}
                    className="support-auth__input"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    maxLength={200}
                    placeholder={copy.subjectPlaceholder}
                  />
                </div>

                <div className="support-create__field support-create__field--wide">
                  <label className="support-auth__label" htmlFor={`${formId}-message`}>
                    {copy.message}
                  </label>
                  <textarea
                    ref={ticketMessageRef}
                    id={`${formId}-message`}
                    className="support-auth__input support-create__textarea"
                    required
                    value={ticketBody}
                    onChange={(e) => setTicketBody(e.target.value)}
                    maxLength={8000}
                    rows={2}
                    placeholder={copy.messagePlaceholder}
                  />
                </div>

                <SupportAttachmentPicker
                  files={ticketFiles}
                  onChange={setTicketFiles}
                  locale={locale}
                  copy={copy}
                  disabled={submitting}
                  progress={ticketProgress}
                />

                {submitError ? (
                  <p className="support-auth__error" role="alert">
                    {submitError}
                  </p>
                ) : null}

                <ButtonComponent
                  type="submit"
                  variant="secondary"
                  fullWidth
                  disabled={submitting}
                  className="support-create__submit"
                >
                  {submitting ? copy.submitting : copy.submitTicket}
                </ButtonComponent>
              </form>
            )}
          </div>
        ) : (
          <div className="support-tickets" role="tabpanel">
            {activeId ? (
              <div className="support-thread">
                <div className="support-thread__header">
                  <button
                    type="button"
                    className="support-thread__back"
                    onClick={() => {
                      setActiveId(null)
                      setDetail(null)
                      setReplyOpen(false)
                      void loadTickets()
                    }}
                  >
                    ← {copy.myTickets}
                  </button>
                  {detail ? (
                    <>
                      <span className="support-thread__sep" aria-hidden="true">
                        |
                      </span>
                      <h2 className="support-thread__title" title={detail.subject}>
                        {detail.subject}
                      </h2>
                      <span className="support-thread__sep" aria-hidden="true">
                        |
                      </span>
                      <span className="support-thread__ref">{detail.reference}</span>
                      <span className="support-thread__sep" aria-hidden="true">
                        |
                      </span>
                      <span className={`support-status support-status--${detail.status}`}>
                        {statusText(detail)}
                      </span>
                    </>
                  ) : null}
                </div>

                <div
                  className="support-thread__scroll"
                  ref={threadScrollRef}
                  onScroll={onThreadScroll}
                >
                  {detailLoading ? <p className="support-auth__status">{copy.loadingConversation}</p> : null}
                  {!detailLoading && !detail && replyError ? (
                    <p className="support-auth__error" role="alert">
                      {replyError}
                    </p>
                  ) : null}
                  {detail?.messages.map((m) => (
                    <article
                      key={m.id}
                      className={`support-bubble support-bubble--${m.from}`}
                    >
                      <header className="support-bubble__meta">
                        <span>{m.from === 'agent' ? m.authorName || copy.supportAuthor : copy.you}</span>
                        <time dateTime={m.createdAt}>{formatDate(m.createdAt, locale)}</time>
                      </header>
                      <p className="support-bubble__body">
                        {m.from === 'customer' && m.body === FILES_ONLY_REPLY ? copy.attachedFiles : m.body}
                      </p>
                      {m.attachments && m.attachments.length > 0 ? (
                        <ul className="support-attach__list support-attach__list--thread">
                          {m.attachments.map((file) => {
                            const href = `/api/support-tickets/${encodeURIComponent(detail.id)}/attachments/${encodeURIComponent(file.id)}`
                            return (
                              <li key={file.id} className="support-attach__item">
                                {isPreviewableImage(file.contentType) ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    className="support-attach__preview"
                                    src={href}
                                    alt={file.filename}
                                  />
                                ) : (
                                  <span className="support-attach__icon" aria-hidden="true">
                                    {fileLabel(attachmentIconLabel(file.contentType, file.filename))}
                                  </span>
                                )}
                                <span className="support-attach__meta">
                                  <span className="support-attach__name">{file.filename}</span>
                                  <span className="support-attach__size">
                                    {fileLabel(attachmentTypeLabel(file.contentType, file.filename))} ·{' '}
                                    {formatAttachmentSize(file.size, locale)}
                                  </span>
                                </span>
                                <a className="support-attach__download" href={href}>
                                  {copy.download}
                                </a>
                              </li>
                            )
                          })}
                        </ul>
                      ) : null}
                    </article>
                  ))}
                  {!detailLoading && detail && detail.messages.length === 0 ? (
                    <p className="support-auth__status">{copy.noMessages}</p>
                  ) : null}
                  <div ref={threadEndRef} />
                </div>

                <div className="support-thread__footer">
                  {!replyOpen ? (
                    <button
                      type="button"
                      className="support-thread__reply-open"
                      onClick={() => {
                        setReplyError(null)
                        setReplyOpen(true)
                      }}
                    >
                      {copy.reply}
                    </button>
                  ) : (
                    <form className="support-thread__composer" onSubmit={sendReply}>
                      {replyError ? (
                        <p className="support-auth__error" role="alert">
                          {replyError}
                        </p>
                      ) : null}
                      <textarea
                        ref={replyTextareaRef}
                        className="support-auth__input support-thread__reply"
                        value={reply}
                        onChange={(e) => setReply(e.target.value)}
                        rows={2}
                        maxLength={8000}
                        placeholder={copy.replyPlaceholder}
                        aria-label={copy.replyLabel}
                      />
                      <SupportAttachmentPicker
                        files={replyFiles}
                        onChange={setReplyFiles}
                        locale={locale}
                        copy={copy}
                        disabled={replyBusy}
                        progress={replyProgress}
                      />
                      <div className="support-thread__composer-actions">
                        <button
                          type="button"
                          className="support-btn-ghost support-thread__reply-close"
                          onClick={() => {
                            setReplyOpen(false)
                            setReplyError(null)
                          }}
                          disabled={replyBusy}
                        >
                          {copy.cancel}
                        </button>
                        <button
                          className="support-auth__submit"
                          type="submit"
                          disabled={replyBusy || (!reply.trim() && replyFiles.length === 0)}
                        >
                          {replyBusy ? copy.sending : copy.sendReply}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            ) : (
              <div className="support-ticket-list">
                {ticketsLoading ? <p className="support-auth__status">{copy.loadingTickets}</p> : null}
                {ticketsError ? (
                  <p className="support-auth__error" role="alert">
                    {ticketsError}
                  </p>
                ) : null}
                {!ticketsLoading && !ticketsError && tickets.length === 0 ? (
                  <div className="support-empty">
                    <p>{copy.noTickets}</p>
                    <button
                      type="button"
                      className="support-auth__submit"
                      onClick={() => setTab('create')}
                    >
                      {copy.createTicket}
                    </button>
                  </div>
                ) : null}
                <ul className="support-ticket-list__items">
                  {tickets.map((t) => (
                    <li key={t.id}>
                      <button
                        type="button"
                        className="support-ticket-card"
                        onClick={() => void openTicket(t.id)}
                      >
                        <span className="support-ticket-card__ref">{t.reference}</span>
                        <span className="support-ticket-card__subject">
                          {t.subject}
                          {t.unread ? <span className="support-ticket-card__unread">{copy.new}</span> : null}
                        </span>
                        <span className="support-ticket-card__row">
                          <span className={`support-status support-status--${t.status}`}>
                            {statusText(t)}
                          </span>
                          <time dateTime={t.updatedAt}>{formatDate(t.updatedAt, locale)}</time>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
