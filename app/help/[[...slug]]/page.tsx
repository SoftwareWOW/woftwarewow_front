import { HelpSupportNavbar } from '@/components/wow/help-support/HelpSupportNavbar'
import { getDictionary } from '@/i18n/dictionary'
import { resolveHelpSupportLocale } from '@/lib/help-support-locale'
import { loadHelpCenterDocument } from '@/lib/helpwell-content'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

type PageProps = {
  params: Promise<{ slug?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function buildHelpRequest(
  slug: string[] | undefined,
  searchParams: Record<string, string | string[] | undefined>,
  headerList: Headers,
): Request {
  const path = slug?.length ? `/help/${slug.join('/')}` : '/help'
  const url = new URL(path, 'http://localhost')
  for (const [key, value] of Object.entries(searchParams)) {
    if (value == null) continue
    if (Array.isArray(value)) value.forEach((item) => url.searchParams.append(key, item))
    else url.searchParams.set(key, value)
  }

  const incoming = new Headers()
  const cookie = headerList.get('cookie')
  const accept = headerList.get('accept')
  const host = headerList.get('host')
  if (cookie) incoming.set('cookie', cookie)
  if (accept) incoming.set('accept', accept)
  if (host) incoming.set('host', host)

  return new Request(url, { method: 'GET', headers: incoming })
}

export default async function HelpPage({ params, searchParams }: PageProps) {
  const [{ slug }, query, headerList, locale] = await Promise.all([
    params,
    searchParams,
    headers(),
    resolveHelpSupportLocale(),
  ])

  const dictionary = await getDictionary(locale)
  const request = buildHelpRequest(slug, query, headerList)
  const doc = await loadHelpCenterDocument(request)

  if (!doc.isHtml) {
    notFound()
  }

  if (doc.status === 404) {
    notFound()
  }

  const activePath = slug?.length ? `/help/${slug.join('/')}` : '/help'

  return (
    <>
      {doc.headExtras ? (
        <div
          // HelpWell base CSS (style/link tags still apply when placed in body).
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: doc.headExtras }}
        />
      ) : null}

      <HelpSupportNavbar
        homeHref="/help"
        homeLabel={dictionary.helpSupportChrome.home}
        activePath={activePath}
        navbar={dictionary.navbar}
        languageSwitcher={dictionary.languageSwitcher}
        links={[
          { id: 'help', label: dictionary.helpSupportChrome.help, href: '/help' },
          {
            id: 'changelog',
            label: dictionary.helpSupportChrome.changelog,
            href: '/help/changelog',
          },
          { id: 'roadmap', label: dictionary.helpSupportChrome.roadmap, href: '/help/roadmap' },
          { id: 'support', label: dictionary.helpSupportChrome.support, href: '/support' },
        ]}
      />

      <div
        className="help-shell-content"
        dangerouslySetInnerHTML={{ __html: doc.bodyHtml }}
      />
    </>
  )
}
