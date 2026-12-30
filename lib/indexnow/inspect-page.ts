import { createHash } from 'node:crypto'

export type PageState =
  /** Public and its own original. `hash` changes when the visible content changes. */
  | { kind: 'live'; hash: string }
  /** Removed, moved, or no longer meant for search. */
  | { kind: 'gone'; hash: 'gone' }
  /** Not a separate page: it names another address as the original (an untranslated French page, for example). */
  | { kind: 'other'; reason: string }
  | { kind: 'unknown'; reason: string }

const GONE: PageState = { kind: 'gone', hash: 'gone' }

/** Text, pictures and links of the page itself. Header, footer, menus, styles and scripts do not count. */
export function contentHash(html: string): string {
  const pick = (pattern: RegExp, source: string) => source.match(pattern)?.[1] ?? ''
  const body = pick(/<body[^>]*>([\s\S]*)<\/body>/i, html)
    .replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<(header|footer|nav)\b[\s\S]*?<\/\1>/gi, ' ')
    // Next.js sometimes streams these after the start of the body and sometimes before it.
    .replace(/<title\b[\s\S]*?<\/title>|<(link|meta)\b[^>]*>/gi, '')
  const parts = [
    pick(/<title[^>]*>([\s\S]*?)<\/title>/i, html),
    pick(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i, html),
    ...[...body.matchAll(/\s(?:src|href|alt)="([^"]*)"/g)].map((match) => match[1]),
    body.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
  ]
  return createHash('sha256').update(parts.join('\n')).digest('hex')
}

/** Opens the address like a search engine would. What it finds there decides, not what the CMS or a caller says. */
export async function inspectPage(url: string): Promise<PageState> {
  let response: Response
  let html: string
  try {
    response = await fetch(url, {
      redirect: 'manual',
      cache: 'no-store',
      headers: { 'user-agent': 'wow-indexnow', accept: 'text/html' },
      signal: AbortSignal.timeout(25_000),
    })
    html = await response.text()
  } catch (error) {
    return { kind: 'unknown', reason: error instanceof Error ? error.message : 'no answer' }
  }

  if ([404, 410].includes(response.status)) return GONE
  if ([301, 302, 307, 308].includes(response.status)) return GONE
  if (response.status !== 200) return { kind: 'unknown', reason: `answers ${response.status}` }

  const robots = `${response.headers.get('x-robots-tag') ?? ''} ${html.match(/<meta[^>]*name="robots"[^>]*>/i)?.[0] ?? ''}`
  if (/noindex/i.test(robots)) return GONE
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i)?.[1]?.replace(/\/$/, '')
  if (canonical !== url) return { kind: 'other', reason: `original is ${canonical ?? 'not named'}` }
  return { kind: 'live', hash: contentHash(html) }
}
