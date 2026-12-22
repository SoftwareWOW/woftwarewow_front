/** Shared Help Center / Strapi upload constraints. Bytes, never expose tokens. */

/** Vercel Functions default request body cap is 4.5 MB; stay under it with multipart overhead. */
export const HELP_UPLOAD_MAX_BYTES = 4 * 1024 * 1024

export const HELP_UPLOAD_MAX_FILES = 8

export const HELP_IMAGE_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
] as const

export const HELP_DOCUMENT_MIME_TYPES = [
  'application/pdf',
  'text/plain',
  'text/csv',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
] as const

export type HelpImageMime = (typeof HELP_IMAGE_MIME_TYPES)[number]
export type HelpDocumentMime = (typeof HELP_DOCUMENT_MIME_TYPES)[number]
export type HelpUploadMime = HelpImageMime | HelpDocumentMime

export type HelpUploadKind = 'image' | 'document'

const EXT_BY_MIME: Record<HelpUploadMime, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
  'text/plain': 'txt',
  'text/csv': 'csv',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/vnd.ms-excel': 'xls',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
}

const MIME_BY_EXT: Record<string, HelpUploadMime> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  pdf: 'application/pdf',
  txt: 'text/plain',
  csv: 'text/csv',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
}

export function helpUploadAcceptAttribute(): string {
  return [
    ...HELP_IMAGE_MIME_TYPES,
    ...HELP_DOCUMENT_MIME_TYPES,
    '.png',
    '.jpg',
    '.jpeg',
    '.gif',
    '.webp',
    '.pdf',
    '.txt',
    '.csv',
    '.doc',
    '.docx',
    '.xls',
    '.xlsx',
  ].join(',')
}

export function extensionForHelpMime(mime: HelpUploadMime): string {
  return EXT_BY_MIME[mime]
}

export function isHelpImageMime(mime: string): mime is HelpImageMime {
  return (HELP_IMAGE_MIME_TYPES as readonly string[]).includes(mime)
}

export function kindForHelpMime(mime: HelpUploadMime): HelpUploadKind {
  return isHelpImageMime(mime) ? 'image' : 'document'
}

function startsWith(bytes: Uint8Array, prefix: number[]): boolean {
  return prefix.every((value, index) => bytes[index] === value)
}

function ascii(bytes: Uint8Array, start: number, length: number): string {
  return String.fromCharCode(...bytes.slice(start, start + length))
}

function looksLikeSvg(bytes: Uint8Array): boolean {
  const head = new TextDecoder()
    .decode(bytes.slice(0, 1024))
    .replace(/^\uFEFF/, '')
  return /^\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i.test(head)
}

function looksLikeHtml(bytes: Uint8Array): boolean {
  const head = new TextDecoder().decode(bytes.slice(0, 256)).trim().toLowerCase()
  return head.startsWith('<!doctype html') || head.startsWith('<html') || head.startsWith('<script')
}

function isMostlyText(bytes: Uint8Array): boolean {
  const sample = bytes.slice(0, 2048)
  if (sample.length === 0) return false
  let weird = 0
  for (const value of sample) {
    if (value === 0) return false
    if (value < 9 || (value > 13 && value < 32)) weird += 1
  }
  return weird / sample.length < 0.05
}

function zipLooksLikeOffice(bytes: Uint8Array, extension: string): boolean {
  if (!startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]) && !startsWith(bytes, [0x50, 0x4b, 0x05, 0x06])) {
    return false
  }
  return extension === 'docx' || extension === 'xlsx'
}

/** Detect type from magic bytes first; filename is only a hint for Office/text files. */
export function sniffHelpUpload(
  bytes: Uint8Array,
  filename: string,
): { mime: HelpUploadMime; kind: HelpUploadKind } | { error: string } {
  if (bytes.byteLength === 0) return { error: 'Choose a file to upload.' }
  if (looksLikeSvg(bytes)) {
    return { error: 'SVG files are not allowed. Save the image as PNG and upload that.' }
  }
  if (looksLikeHtml(bytes)) {
    return { error: 'HTML and script files are not allowed.' }
  }

  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return { mime: 'image/png', kind: 'image' }
  }
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) {
    return { mime: 'image/jpeg', kind: 'image' }
  }
  if (ascii(bytes, 0, 6) === 'GIF87a' || ascii(bytes, 0, 6) === 'GIF89a') {
    return { mime: 'image/gif', kind: 'image' }
  }
  if (ascii(bytes, 0, 4) === 'RIFF' && ascii(bytes, 8, 4) === 'WEBP') {
    return { mime: 'image/webp', kind: 'image' }
  }
  if (ascii(bytes, 0, 4) === '%PDF') {
    return { mime: 'application/pdf', kind: 'document' }
  }

  const extension = filename.split('.').pop()?.toLowerCase() ?? ''
  const hinted = MIME_BY_EXT[extension]

  if (startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1])) {
    if (hinted === 'application/msword' || hinted === 'application/vnd.ms-excel') {
      return { mime: hinted, kind: 'document' }
    }
    return { error: 'Upload a Word or Excel document with a .doc or .xls extension.' }
  }

  if (zipLooksLikeOffice(bytes, extension) && hinted) {
    return { mime: hinted, kind: 'document' }
  }

  if ((hinted === 'text/plain' || hinted === 'text/csv') && isMostlyText(bytes)) {
    return { mime: hinted, kind: 'document' }
  }

  return {
    error:
      'Upload a PNG, JPEG, GIF, WebP, PDF, TXT, CSV, DOC, DOCX, XLS or XLSX file.',
  }
}

export function sanitizeHelpUploadName(filename: string, mime: HelpUploadMime): string {
  const base = filename.replace(/\\/g, '/').split('/').pop() ?? 'file'
  const cleaned = base.replace(/[^\w.\- ()[\]]+/g, '_').replace(/^\.+/, '').slice(0, 120)
  const ext = extensionForHelpMime(mime)
  const withoutExt = cleaned.replace(/\.[A-Za-z0-9]{1,8}$/, '') || 'file'
  return `${withoutExt}.${ext}`
}

export function helpUploadTooLargeMessage(): string {
  return `That file is over ${Math.round(HELP_UPLOAD_MAX_BYTES / (1024 * 1024))} MB. Use a smaller file.`
}
