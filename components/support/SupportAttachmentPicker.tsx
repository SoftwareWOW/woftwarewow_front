'use client'

import { useEffect, useId, useRef, useState } from 'react'

import {
  formatAttachmentSize,
  HELPDESK_ATTACHMENT_ACCEPT,
  HELPDESK_ATTACHMENT_MAX_BYTES,
  HELPDESK_ATTACHMENT_MAX_FILES,
  isPreviewableImage,
} from '@/lib/helpdesk-attachment-limits'

export type PendingAttachment = {
  id: string
  file: File
  previewUrl: string | null
}

type Props = {
  files: PendingAttachment[]
  onChange: (files: PendingAttachment[]) => void
  disabled?: boolean
  progress?: Record<string, number>
  error?: string | null
}

export function createPendingAttachments(list: FileList | File[]): PendingAttachment[] {
  return Array.from(list).map((file) => ({
    id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
    file,
    previewUrl: isPreviewableImage(file.type) ? URL.createObjectURL(file) : null,
  }))
}

export function revokePendingAttachments(files: PendingAttachment[]) {
  for (const item of files) {
    if (item.previewUrl) URL.revokeObjectURL(item.previewUrl)
  }
}

export function SupportAttachmentPicker({ files, onChange, disabled, progress, error }: Props) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [localError, setLocalError] = useState<string | null>(null)

  useEffect(() => {
    return () => revokePendingAttachments(files)
    // Only revoke on unmount; parent owns replacements.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep the browser's own "N files" text in step with the attached list.
  useEffect(() => {
    if (!inputRef.current) return
    const transfer = new DataTransfer()
    for (const item of files) transfer.items.add(item.file)
    inputRef.current.files = transfer.files
  }, [files])

  const remaining = HELPDESK_ATTACHMENT_MAX_FILES - files.length

  function addFiles(list: FileList | null) {
    const next = [...files]
    for (const file of Array.from(list ?? [])) {
      if (next.length >= HELPDESK_ATTACHMENT_MAX_FILES) {
        setLocalError(`You can attach up to ${HELPDESK_ATTACHMENT_MAX_FILES} files.`)
        break
      }
      if (file.size > HELPDESK_ATTACHMENT_MAX_BYTES) {
        setLocalError('Each file must be 4 MB or smaller.')
        continue
      }
      next.push(...createPendingAttachments([file]))
    }
    onChange(next)
  }

  function removeFile(id: string) {
    const target = files.find((item) => item.id === id)
    if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl)
    onChange(files.filter((item) => item.id !== id))
    setLocalError(null)
  }

  const shownError = error || localError

  return (
    <div className="support-attach">
      <label className="support-auth__label" htmlFor={inputId}>
        Attachments (Optional)
      </label>
      <input
        ref={inputRef}
        id={inputId}
        className="support-attach__input"
        type="file"
        multiple
        accept={HELPDESK_ATTACHMENT_ACCEPT}
        disabled={disabled || remaining <= 0}
        onChange={(event) => {
          setLocalError(null)
          addFiles(event.target.files)
        }}
      />
      <p className="support-attach__hint">
        Images, screenshots, PDFs, Word and Excel files. Up to {HELPDESK_ATTACHMENT_MAX_FILES} files, 4 MB each.
      </p>
      {files.length > 0 ? (
        <ul className="support-attach__list">
          {files.map((item) => (
            <li key={item.id} className="support-attach__item">
              {item.previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="support-attach__preview" src={item.previewUrl} alt="" />
              ) : (
                <span className="support-attach__icon" aria-hidden="true">
                  FILE
                </span>
              )}
              <span className="support-attach__meta">
                <span className="support-attach__name">{item.file.name}</span>
                {typeof progress?.[item.id] === 'number' ? (
                  <span className="support-attach__progress">
                    {progress[item.id]}%
                    <progress max={100} value={progress[item.id]} aria-label={`Uploading ${item.file.name}`} />
                  </span>
                ) : (
                  <span className="support-attach__size">{formatAttachmentSize(item.file.size)}</span>
                )}
              </span>
              <button
                type="button"
                className="support-attach__remove"
                onClick={() => removeFile(item.id)}
                disabled={disabled}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {shownError ? (
        <p className="support-auth__error" role="alert">
          {shownError}
        </p>
      ) : null}
    </div>
  )
}

export function uploadAttachmentWithProgress(
  url: string,
  file: File,
  messageId: string | undefined,
  onProgress: (percent: number) => void,
): Promise<{ ok: boolean; error?: string }> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', url)
    xhr.withCredentials = true
    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return
      onProgress(Math.round((event.loaded / event.total) * 100))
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
    const form = new FormData()
    form.append('file', file)
    if (messageId) form.append('messageId', messageId)
    xhr.send(form)
  })
}

