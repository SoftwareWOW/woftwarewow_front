export function slugifyEventTitle(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function eventSlugFromHref(href?: string | null): string | null {
  if (!href?.trim()) return null
  const normalized = href.trim().replace(/\/$/, '')
  const match = normalized.match(/\/event(?:\/details)?\/([^/?#]+)/i)
  if (!match?.[1]) return null
  // Editors sometimes paste the title into the link; spaces and accents would make an address that never opens.
  return slugifyEventTitle(safeDecode(match[1])) || null
}

export function resolveEventSlug(event: {
  slug?: string | null
  href?: string | null
  title: string
}): string {
  const explicit = event.slug?.trim()
  // A title typed into the slug field (spaces, accents) would make an address that never opens.
  if (explicit) return /^[\w-]+$/.test(explicit) ? explicit : slugifyEventTitle(explicit)
  const fromHref = eventSlugFromHref(event.href)
  if (fromHref) return fromHref
  return slugifyEventTitle(event.title)
}

export function resolveEventDetailsHref(
  href: string | undefined | null,
  title: string,
  slug?: string | null,
): string {
  return `/event/${resolveEventSlug({ slug, href, title })}`
}
