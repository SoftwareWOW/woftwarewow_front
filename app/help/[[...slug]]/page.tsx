import { HelpSupportNavbar } from '@/components/wow/help-support/HelpSupportNavbar'
import { getDictionary } from '@/i18n/dictionary'
import { resolveHelpSupportLocale } from '@/lib/help-support-locale'
import { helpCenterHref, supportPortalHref } from '@/lib/help-support-urls'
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

  const helpHome = helpCenterHref()
  // Only highlight Changelog / Roadmap when those routes are open — never Help/Support by default.
  const slugPath = slug?.join('/') ?? ''
  const activePath =
    slugPath === 'changelog' || slugPath.startsWith('changelog/')
      ? helpCenterHref('/changelog')
      : slugPath === 'roadmap' || slugPath.startsWith('roadmap/')
        ? helpCenterHref('/roadmap')
        : undefined

  return (
    <>
      {doc.headExtras ? (
        <div
          // HelpWell base CSS (style/link tags still apply when placed in body).
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: doc.headExtras }}
        />
      ) : null}

      {/* After HelpWell CSS so body-colored cards + borders win the cascade. */}
      <style
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: `
.help-shell-content .hc-search,
.help-shell-content .hc-card,
.help-shell-content .hc-ucard,
.help-shell-content .hc-ucard > .hc-card,
.help-shell-content .hc-hub-card,
.help-shell-content .hc-cl-card,
.help-shell-content .hc-tiles a,
.help-shell-content .hc-ucard[data-tint],
.help-shell-content .hc-ucard[data-tint='peach'],
.help-shell-content .hc-ucard[data-tint='butter'],
.help-shell-content .hc-ucard[data-tint='mint'] {
  background: #ededed !important;
  background-color: #ededed !important;
  border: 1px solid #1515151a !important;
  box-shadow: none !important;
  transform: none !important;
}
.help-shell-content .hc-ucard { padding: 0 !important; }
.help-shell-content .hc-ucard > .hc-card { margin: 0 !important; }
.help-shell-content .hc-umeta {
  height: auto !important;
  min-height: 22px !important;
  padding-top: 0.5rem !important;
  padding-bottom: 0.5rem !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  box-sizing: border-box !important;
}
.dark .help-shell-content .hc-search,
.dark .help-shell-content .hc-card,
.dark .help-shell-content .hc-ucard,
.dark .help-shell-content .hc-ucard > .hc-card,
.dark .help-shell-content .hc-hub-card,
.dark .help-shell-content .hc-cl-card,
.dark .help-shell-content .hc-tiles a,
.dark .help-shell-content .hc-ucard[data-tint] {
  background: #171717 !important;
  background-color: #171717 !important;
  border-color: #edf0f51a !important;
}
.help-shell-content .hc-card:hover,
.help-shell-content .hc-ucard:hover,
.help-shell-content .hc-ucard:hover > .hc-card,
.help-shell-content .hc-hub-card:hover {
  background: #ededed !important;
  background-color: #ededed !important;
  border-color: #1515151a !important;
  box-shadow: none !important;
  transform: none !important;
}
.dark .help-shell-content .hc-card:hover,
.dark .help-shell-content .hc-ucard:hover,
.dark .help-shell-content .hc-ucard:hover > .hc-card,
.dark .help-shell-content .hc-hub-card:hover {
  background: #171717 !important;
  background-color: #171717 !important;
  border-color: #edf0f51a !important;
}
`,
        }}
      />

      <HelpSupportNavbar
        homeHref={helpHome}
        homeLabel={dictionary.helpSupportChrome.home}
        activePath={activePath}
        navbar={dictionary.navbar}
        languageSwitcher={dictionary.languageSwitcher}
        links={[
          {
            id: 'changelog',
            label: dictionary.helpSupportChrome.changelog,
            href: helpCenterHref('/changelog'),
          },
          { id: 'roadmap', label: dictionary.helpSupportChrome.roadmap, href: helpCenterHref('/roadmap') },
          { id: 'support', label: dictionary.helpSupportChrome.support, href: supportPortalHref() },
        ]}
      />

      <div
        className="help-shell-content"
        dangerouslySetInnerHTML={{ __html: doc.bodyHtml }}
      />
    </>
  )
}
