import {
  HELP_UPLOAD_MAX_BYTES,
  helpUploadTooLargeMessage,
  kindForHelpMime,
  sanitizeHelpUploadName,
  sniffHelpUpload,
  type HelpUploadKind,
  type HelpUploadMime,
} from '@/lib/strapi/upload-limits'

const DEFAULT_STRAPI_URL = 'https://wow.softwarewow.xyz'
const LIKELY_NEXT_DEV_PORTS = new Set(['3000', '3001', '3002'])

export type StrapiUploadedFile = {
  id: number
  documentId?: string
  name: string
  alternativeText?: string | null
  caption?: string | null
  width?: number | null
  height?: number | null
  hash?: string
  ext?: string
  mime: string
  size: number
  url: string
  previewUrl?: string | null
  provider?: string
}

export type HelpUploadedFile = {
  strapiId: number
  documentId: string | null
  name: string
  mime: HelpUploadMime | string
  kind: HelpUploadKind
  size: number
  url: string
  width: number | null
  height: number | null
  hash: string | null
  ext: string | null
}

export class StrapiUploadError extends Error {
  readonly status: number

  constructor(message: string, status = 502) {
    super(message)
    this.name = 'StrapiUploadError'
    this.status = status
  }
}

function resolveStrapiBaseUrl(): string {
  const raw = process.env.STRAPI_URL?.trim()
  if (!raw) return DEFAULT_STRAPI_URL

  const normalized = raw.replace(/\/$/, '')
  try {
    const parsed = new URL(normalized.includes('://') ? normalized : `https://${normalized}`)
    const isLocalHost = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1'
    const port = parsed.port || (parsed.protocol === 'https:' ? '443' : '80')
    if (isLocalHost && LIKELY_NEXT_DEV_PORTS.has(port)) return DEFAULT_STRAPI_URL
    return `${parsed.protocol}//${parsed.host}`
  } catch {
    return DEFAULT_STRAPI_URL
  }
}

function uploadToken(): string {
  return process.env.STRAPI_UPLOAD_TOKEN?.trim() || ''
}

export function isStrapiUploadConfigured(): boolean {
  return Boolean(resolveStrapiBaseUrl() && uploadToken())
}

export function absoluteStrapiFileUrl(pathOrUrl: string): string {
  const value = pathOrUrl.trim()
  if (!value) throw new StrapiUploadError('Strapi returned a file without a URL.')
  if (value.startsWith('http://') || value.startsWith('https://')) return value
  const base = resolveStrapiBaseUrl()
  return value.startsWith('/') ? `${base}${value}` : `${base}/${value}`
}

function asUploadedFile(value: unknown): StrapiUploadedFile | null {
  if (!value || typeof value !== 'object') return null
  const row = value as Record<string, unknown>
  const id = typeof row.id === 'number' ? row.id : Number(row.id)
  const url = typeof row.url === 'string' ? row.url : ''
  const name = typeof row.name === 'string' ? row.name : ''
  const mime = typeof row.mime === 'string' ? row.mime : ''
  if (!Number.isFinite(id) || !url) return null
  return {
    id,
    documentId: typeof row.documentId === 'string' ? row.documentId : undefined,
    name,
    alternativeText: typeof row.alternativeText === 'string' ? row.alternativeText : null,
    caption: typeof row.caption === 'string' ? row.caption : null,
    width: typeof row.width === 'number' ? row.width : null,
    height: typeof row.height === 'number' ? row.height : null,
    hash: typeof row.hash === 'string' ? row.hash : undefined,
    ext: typeof row.ext === 'string' ? row.ext : undefined,
    mime,
    size: typeof row.size === 'number' ? row.size : 0,
    url,
    previewUrl: typeof row.previewUrl === 'string' ? row.previewUrl : null,
    provider: typeof row.provider === 'string' ? row.provider : undefined,
  }
}

function parseUploadResponse(payload: unknown): StrapiUploadedFile {
  if (Array.isArray(payload)) {
    const first = asUploadedFile(payload[0])
    if (first) return first
  }
  if (payload && typeof payload === 'object' && 'data' in payload) {
    const data = (payload as { data: unknown }).data
    if (Array.isArray(data)) {
      const first = asUploadedFile(data[0])
      if (first) return first
    }
    const single = asUploadedFile(data)
    if (single) return single
  }
  const single = asUploadedFile(payload)
  if (single) return single
  throw new StrapiUploadError('Strapi did not return the uploaded file.')
}

function strapiErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') return fallback
  const error = (payload as { error?: { message?: unknown } }).error
  if (error && typeof error.message === 'string' && error.message.trim()) {
    return error.message
  }
  const message = (payload as { message?: unknown }).message
  return typeof message === 'string' && message.trim() ? message : fallback
}

/**
 * Server-only Strapi upload. Uses STRAPI_URL + STRAPI_UPLOAD_TOKEN.
 * Never import this module from client components.
 */
export async function uploadBytesToStrapi(input: {
  bytes: Uint8Array
  filename: string
  mime: string
  alternativeText?: string
}): Promise<StrapiUploadedFile> {
  const token = uploadToken()
  if (!token) {
    throw new StrapiUploadError('File uploads are not configured.', 503)
  }

  const base = resolveStrapiBaseUrl()
  const form = new FormData()
  const blob = new Blob([Buffer.from(input.bytes)], { type: input.mime })
  form.append('files', blob, input.filename)
  if (input.alternativeText) {
    form.append(
      'fileInfo',
      JSON.stringify({
        alternativeText: input.alternativeText,
        caption: input.alternativeText,
      }),
    )
  }

  let response: Response
  try {
    response = await fetch(`${base}/api/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
      cache: 'no-store',
      signal: AbortSignal.timeout(Number(process.env.STRAPI_UPLOAD_TIMEOUT_MS ?? 120_000)),
    })
  } catch {
    throw new StrapiUploadError('The file store could not be reached. Try again.', 502)
  }

  const payload = (await response.json().catch(() => null)) as unknown
  if (!response.ok) {
    const status = response.status === 413 ? 413 : response.status >= 500 ? 502 : 400
    throw new StrapiUploadError(
      strapiErrorMessage(payload, 'The file could not be stored.'),
      status,
    )
  }

  // Strapi always answers with JSON. A web page with status 200 comes from the hosting in front of it.
  if (!(response.headers.get('content-type') ?? '').includes('json')) {
    console.error(`[strapi] Upload got a web page instead of JSON from ${base}: the hosting's bot protection may be blocking it.`)
    throw new StrapiUploadError(
      'The media server’s security check blocked this upload, so the file was not saved. Ask your hosting provider to allow requests to /api.',
      502,
    )
  }

  return parseUploadResponse(payload)
}

export async function findStrapiUploadFile(id: number): Promise<StrapiUploadedFile | null> {
  const token = uploadToken()
  if (!token) throw new StrapiUploadError('File uploads are not configured.', 503)

  const response = await fetch(`${resolveStrapiBaseUrl()}/api/upload/files/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  })
  if (response.status === 404) return null
  if (!response.ok) {
    throw new StrapiUploadError('The stored file could not be loaded.', 502)
  }
  return asUploadedFile(await response.json().catch(() => null))
}

/** Delete a stored file and its smaller sizes. A file that is already gone counts as deleted. */
export async function deleteStrapiUploadFile(id: number, url: string): Promise<void> {
  const token = uploadToken()
  if (!token) throw new StrapiUploadError('File uploads are not configured.', 503)

  // The same id on another media server would be somebody else's file.
  const base = resolveStrapiBaseUrl()
  if (!url.startsWith(`${base}/`)) {
    throw new StrapiUploadError(`File ${id} is not on the media server in use.`, 409)
  }

  const response = await fetch(`${base}/api/upload/files/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  })
  if (response.status === 404) return
  // Strapi always answers with JSON. A web page with status 200 comes from the hosting in front of it.
  if (!response.ok || (response.headers.get('content-type') ?? '').includes('html')) {
    const hint =
      response.status === 401 || response.status === 403
        ? ' In Strapi, allow Upload → destroy for the STRAPI_UPLOAD_TOKEN token.'
        : ''
    throw new StrapiUploadError(`The media server did not delete file ${id} (${response.status}).${hint}`, 502)
  }
}

/** Validate a Help Center file and store the bytes on Strapi. */
export async function uploadHelpCenterFile(input: {
  bytes: Uint8Array
  filename: string
  alternativeText?: string
}): Promise<HelpUploadedFile> {
  if (input.bytes.byteLength > HELP_UPLOAD_MAX_BYTES) {
    throw new StrapiUploadError(helpUploadTooLargeMessage(), 413)
  }

  const sniffed = sniffHelpUpload(input.bytes, input.filename)
  if ('error' in sniffed) {
    throw new StrapiUploadError(sniffed.error, 415)
  }

  const filename = sanitizeHelpUploadName(input.filename, sniffed.mime)
  const stored = await uploadBytesToStrapi({
    bytes: input.bytes,
    filename,
    mime: sniffed.mime,
    alternativeText: input.alternativeText,
  })

  const storedMime = stored.mime?.trim() || sniffed.mime
  const kind =
    storedMime.startsWith('image/') || sniffed.kind === 'image'
      ? 'image'
      : kindForHelpMime(sniffed.mime)

  return {
    strapiId: stored.id,
    documentId: stored.documentId ?? null,
    name: stored.name || filename,
    mime: storedMime,
    kind,
    size: input.bytes.byteLength,
    url: absoluteStrapiFileUrl(stored.url),
    width: stored.width ?? null,
    height: stored.height ?? null,
    hash: stored.hash ?? null,
    ext: stored.ext ?? null,
  }
}
