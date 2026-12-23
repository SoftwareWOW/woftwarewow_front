import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'

import {
  HELP_UPLOAD_MAX_BYTES,
  sniffHelpUpload,
  type HelpUploadMime,
} from '@/lib/strapi/upload-limits'
import { identityTokenSecret } from '@/lib/support-auth/config'

const DEFAULT_STRAPI_URL = 'https://wow.softwarewow.xyz'

export class PrivateStorageError extends Error {
  readonly status: number

  constructor(message: string, status = 502) {
    super(message)
    this.name = 'PrivateStorageError'
    this.status = status
  }
}

export function helpdeskAttachmentsEnabled(): boolean {
  return (
    process.env.HELPDESK_ATTACHMENTS === '1' &&
    privateToken().length >= 32 &&
    Boolean(privateBaseUrl())
  )
}

function privateToken(): string {
  return process.env.STRAPI_PRIVATE_TOKEN?.trim() || ''
}

function privateBaseUrl(): string {
  const raw = process.env.STRAPI_PRIVATE_URL?.trim() || process.env.STRAPI_URL?.trim() || DEFAULT_STRAPI_URL
  return raw.replace(/\/$/, '')
}

function signingSecret(): string {
  return identityTokenSecret() || privateToken()
}

export function publicAppOrigin(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.SUPPORT_PUBLIC_URL?.trim() ||
    'http://localhost:3000'
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`).origin
  } catch {
    return 'http://localhost:3000'
  }
}

function storageHost(): string {
  try {
    return new URL(privateBaseUrl()).host
  } catch {
    return 'invalid-private-storage-host'
  }
}

function tokenFingerprint(token: string): string | null {
  if (!token) return null
  return createHash('sha256').update(token).digest('hex').slice(0, 12)
}

function logPrivateStorageFailure(path: string, status: number, upstreamError?: string) {
  const token = privateToken()
  console.error('[helpdesk-attachments] private storage request failed', {
    host: storageHost(),
    path,
    status,
    tokenConfigured: token.length >= 32,
    tokenLength: token.length,
    tokenFingerprint: tokenFingerprint(token),
    upstreamError: upstreamError || null,
    customerSession: 'accepted',
    serviceAuth: status === 401 || status === 403 ? 'rejected' : 'unknown',
  })
}

function authHeaders(): HeadersInit {
  const token = privateToken()
  if (token.length < 32) {
    throw new PrivateStorageError('Private attachment storage is not configured.', 503)
  }
  return { Authorization: `Bearer ${token}` }
}

function storageFailureMessage(status: number, upstreamError?: string): string {
  if (status === 401 || status === 403 || upstreamError === 'Unauthorized.') {
    return 'The file could not be stored.'
  }
  return upstreamError || 'The file could not be stored.'
}

export async function probePrivateHelpdeskStorage(): Promise<boolean> {
  if (privateToken().length < 32) return false
  try {
    const response = await fetch(`${privateBaseUrl()}/api/private-helpdesk/health`, {
      headers: authHeaders(),
      cache: 'no-store',
      signal: AbortSignal.timeout(8_000),
    })
    return response.ok
  } catch {
    return false
  }
}

export async function putPrivateHelpdeskFile(input: {
  key: string
  bytes: Uint8Array
  filename: string
  contentType: string
}): Promise<{ key: string; filename: string; contentType: string; size: number }> {
  const sniffed = sniffHelpUpload(input.bytes, input.filename)
  if ('error' in sniffed) {
    throw new PrivateStorageError(sniffed.error, 415)
  }
  if (input.bytes.byteLength > HELP_UPLOAD_MAX_BYTES) {
    throw new PrivateStorageError('That file is over 4 MB. Use a smaller file.', 413)
  }

  const form = new FormData()
  form.append('key', input.key)
  form.append(
    'file',
    new Blob([Buffer.from(input.bytes)], { type: sniffed.mime }),
    input.filename,
  )

  let response: Response
  try {
    response = await fetch(`${privateBaseUrl()}/api/private-helpdesk/files`, {
      method: 'POST',
      headers: authHeaders(),
      body: form,
      cache: 'no-store',
      signal: AbortSignal.timeout(Number(process.env.STRAPI_UPLOAD_TIMEOUT_MS ?? 30_000)),
    })
  } catch {
    throw new PrivateStorageError('The private file store could not be reached. Try again.', 502)
  }

  const payload = (await response.json().catch(() => null)) as
    | { error?: string; key?: string; filename?: string; contentType?: string; size?: number }
    | null
  if (!response.ok || !payload?.key) {
    logPrivateStorageFailure('/api/private-helpdesk/files', response.status, payload?.error)
    throw new PrivateStorageError(
      storageFailureMessage(response.status, payload?.error),
      response.status === 413 || response.status === 415 ? response.status : 502,
    )
  }

  return {
    key: payload.key,
    filename: payload.filename || input.filename,
    contentType: payload.contentType || sniffed.mime,
    size: payload.size || input.bytes.byteLength,
  }
}

export async function privateHelpdeskFileExists(key: string): Promise<boolean> {
  const url = new URL(`${privateBaseUrl()}/api/private-helpdesk/files`)
  url.searchParams.set('key', key)
  url.searchParams.set('exists', '1')
  const response = await fetch(url, {
    headers: authHeaders(),
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) return false
  const payload = (await response.json().catch(() => null)) as { exists?: boolean } | null
  return Boolean(payload?.exists)
}

export async function getPrivateHelpdeskFile(
  key: string,
): Promise<{ bytes: Buffer; contentType: string; filename: string }> {
  const url = new URL(`${privateBaseUrl()}/api/private-helpdesk/files`)
  url.searchParams.set('key', key)
  const response = await fetch(url, {
    headers: authHeaders(),
    cache: 'no-store',
    signal: AbortSignal.timeout(20_000),
  })
  if (response.status === 404) {
    throw new PrivateStorageError('Attachment not found.', 404)
  }
  if (!response.ok) {
    logPrivateStorageFailure('/api/private-helpdesk/files', response.status)
    throw new PrivateStorageError('The attachment could not be downloaded.', 502)
  }
  const bytes = Buffer.from(await response.arrayBuffer())
  const disposition = response.headers.get('content-disposition') || ''
  const match = /filename="([^"]+)"/.exec(disposition)
  return {
    bytes,
    contentType: response.headers.get('content-type') || 'application/octet-stream',
    filename: match?.[1] || 'attachment',
  }
}

export async function deletePrivateHelpdeskFile(key: string): Promise<void> {
  const url = new URL(`${privateBaseUrl()}/api/private-helpdesk/files`)
  url.searchParams.set('key', key)
  const response = await fetch(url, {
    method: 'DELETE',
    headers: authHeaders(),
    cache: 'no-store',
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok && response.status !== 404) {
    throw new PrivateStorageError('The attachment could not be deleted.', 502)
  }
}

function hmac(value: string): string {
  return createHmac('sha256', signingSecret()).update(value).digest('base64url')
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

export function signHelpdeskUpload(input: {
  key: string
  contentType: string
  maxBytes: number
  ttlSeconds?: number
}): { url: string; fields: Record<string, string> } {
  const exp = String(Math.floor(Date.now() / 1000) + (input.ttlSeconds ?? 300))
  const payload = `${input.key}.${input.contentType}.${input.maxBytes}.${exp}`
  return {
    url: `${publicAppOrigin()}/api/helpdesk-storage/upload`,
    fields: {
      key: input.key,
      contentType: input.contentType,
      maxBytes: String(input.maxBytes),
      exp,
      sig: hmac(payload),
      nonce: randomBytes(8).toString('hex'),
    },
  }
}

export function verifyHelpdeskUploadSignature(fields: {
  key: string
  contentType: string
  maxBytes: string
  exp: string
  sig: string
}): boolean {
  const exp = Number(fields.exp)
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false
  const expected = hmac(`${fields.key}.${fields.contentType}.${fields.maxBytes}.${fields.exp}`)
  return safeEqual(fields.sig, expected)
}

export function helpdeskDownloadUrl(key: string, filename: string): string {
  const params = new URLSearchParams({ key, filename })
  // Relative so agent and customer hosts keep the session cookie on download.
  return `/api/helpdesk-storage/download?${params.toString()}`
}

export function conversationIdFromStorageKey(key: string): string | null {
  const match =
    /^support\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\//i.exec(key)
  return match?.[1] ?? null
}

export type { HelpUploadMime }
