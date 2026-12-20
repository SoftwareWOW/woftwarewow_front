export type HelpTocItem = {
  id: string
  text: string
  depth: number
}

function slugifyHeading(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function extractHelpToc(markdown: string): HelpTocItem[] {
  const items: HelpTocItem[] = []
  const seen = new Map<string, number>()
  for (const line of markdown.split('\n')) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim())
    if (!match) continue
    const text = match[2]!.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim()
    if (!text) continue
    const base = slugifyHeading(text) || 'section'
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)
    items.push({
      id: count ? `${base}-${count}` : base,
      text,
      depth: match[1]!.length,
    })
  }
  return items
}

export function shouldShowHelpToc(markdown: string, items: HelpTocItem[]): boolean {
  return items.length >= 3 || markdown.length > 1800
}
