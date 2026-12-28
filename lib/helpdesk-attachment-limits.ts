/** Client-safe Helpdesk attachment limits. No tokens or storage paths. */

export const HELPDESK_ATTACHMENT_MAX_BYTES = 4 * 1024 * 1024
export const HELPDESK_ATTACHMENT_MAX_FILES = 8

export const HELPDESK_ATTACHMENT_ACCEPT = [
  'image/png',
  'image/jpeg',
  'image/gif',
  'image/webp',
  'application/pdf',
  'text/plain',
  'text/csv',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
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

export function formatAttachmentSize(bytes: number, locale = 'en-US'): string {
  const [b, kb, mb] = locale.startsWith('fr') ? ['o', 'Ko', 'Mo'] : ['B', 'KB', 'MB']
  const oneDecimal = (value: number) =>
    value.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false })
  if (bytes < 1024) return `${bytes} ${b}`
  if (bytes < 1024 * 1024) return `${oneDecimal(bytes / 1024)} ${kb}`
  return `${oneDecimal(bytes / (1024 * 1024))} ${mb}`
}

export function isPreviewableImage(type: string): boolean {
  return type === 'image/png' || type === 'image/jpeg' || type === 'image/gif' || type === 'image/webp'
}

export function attachmentTypeLabel(type: string, filename = ''): string {
  const ext = filename.split('.').pop()?.toUpperCase()
  if (type === 'application/pdf' || ext === 'PDF') return 'PDF'
  if (type.includes('word') || ext === 'DOC' || ext === 'DOCX') return 'Word'
  if (type.includes('excel') || type.includes('spreadsheet') || ext === 'XLS' || ext === 'XLSX') {
    return 'Excel'
  }
  if (type.startsWith('image/')) return 'Image'
  if (type.startsWith('text/') || ext === 'TXT' || ext === 'CSV') return 'Text'
  return ext && ext.length <= 5 ? ext : 'File'
}

/** Keep each file on its message. Unlinked files belong with the opening message. */
export function groupAttachmentsByMessage<T extends { messageId: string | null }>(
  messages: { id: string }[],
  files: T[],
): Map<string, T[]> {
  const ids = new Set(messages.map((message) => message.id))
  const fallback = messages[0]?.id
  const grouped = new Map<string, T[]>()
  for (const file of files) {
    const key = file.messageId && ids.has(file.messageId) ? file.messageId : fallback
    if (!key) continue
    grouped.set(key, [...(grouped.get(key) ?? []), file])
  }
  return grouped
}

export function attachmentIconLabel(type: string, filename = ''): string {
  const label = attachmentTypeLabel(type, filename)
  if (label === 'PDF') return 'PDF'
  if (label === 'Word') return 'DOC'
  if (label === 'Excel') return 'XLS'
  if (label === 'Text') return 'TXT'
  return 'FILE'
}
