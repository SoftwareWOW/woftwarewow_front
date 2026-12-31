/**
 * Read-only SEO audit of a running site: production, a preview, or `next start` on this machine.
 *
 *   npm run seo:audit                                   checks https://wow.onl, help.wow.onl, support.wow.onl
 *   npm run seo:audit -- --base http://localhost:3000   checks a local build (main site only)
 *     --help-base URL --support-base URL                add the other two sites to a local run
 *     --json report.json                                save every finding and the per-page data
 *
 * Exits with 1 when an error is found. Warnings are for people to judge and do not fail the run.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const arg = (name) => {
  const index = process.argv.indexOf(`--${name}`)
  return index > 0 ? process.argv[index + 1] : undefined
}

const SITE = 'https://wow.onl'
const LOCALES = ['en-US', 'fr-CA']
const base = (arg('base') ?? SITE).replace(/\/$/, '')
const live = base === SITE
const helpBase = (arg('help-base') ?? (live ? 'https://help.wow.onl' : '')).replace(/\/$/, '')
const supportBase = (arg('support-base') ?? (live ? 'https://support.wow.onl' : '')).replace(/\/$/, '')
const CONCURRENCY = Number(arg('concurrency') ?? 6)

const findings = []
const passed = []
const report = (level, check, message) => findings.push({ level, check, message })
const error = (check, message) => report('error', check, message)
const warn = (check, message) => report('warning', check, message)
const expect = (ok, check, message) => (ok ? passed.push(check) : error(check, message))

const toFetch = (url) => (url.startsWith(SITE) ? base + url.slice(SITE.length) : url)

async function get(url, attempt = 1) {
  try {
    const response = await fetch(toFetch(url), {
      redirect: 'manual',
      headers: { 'user-agent': 'wow-seo-audit', accept: 'text/html,*/*' },
      signal: AbortSignal.timeout(60_000),
    })
    const body = await response.text()
    return { status: response.status, headers: response.headers, body }
  } catch (cause) {
    if (attempt < 3) return get(url, attempt + 1)
    return { status: 0, headers: new Headers(), body: '', failure: String(cause?.cause?.code ?? cause) }
  }
}

async function pool(items, work) {
  const results = new Array(items.length)
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const index = next++
      results[index] = await work(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, worker))
  return results
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const decode = (value = '') =>
  value
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all)

const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].slice(1).map(([, name, value]) => [name.toLowerCase(), decode(value)]),
  )
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(([tag]) => attributes(tag))
const text = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

function parsePage(html) {
  const jsonLd = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].map(([, json]) => json)
  const markup = html.replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, '')
  const metas = tags(html, 'meta')
  const links = tags(html, 'link')
  const meta = (key) => metas.find((item) => item.name === key || item.property === key)?.content
  // Only the page itself: header, footer and menus repeat on every page and would hide thin or untranslated text.
  const main = markup.replace(/<(header|footer|nav)\b[\s\S]*?<\/\1>/gi, ' ')
  return {
    title: text(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    description: meta('description'),
    robots: meta('robots') ?? '',
    canonicals: links.filter((item) => item.rel === 'canonical').map((item) => item.href),
    hreflang: Object.fromEntries(
      links.filter((item) => item.rel === 'alternate' && item.hreflang).map((item) => [item.hreflang, item.href]),
    ),
    og: { title: meta('og:title'), description: meta('og:description'), url: meta('og:url'), image: meta('og:image') },
    twitter: meta('twitter:card'),
    lang: html.match(/<html[^>]*\blang="([^"]*)"/i)?.[1],
    headings: [...markup.matchAll(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)].map(([, level, own, inner]) => {
      const label = attributes(`<h ${own}>`)
      return { level: Number(label['aria-level'] ?? level), text: label['aria-label'] ?? text(inner) }
    }),
    images: tags(markup, 'img').map((item) => ({ src: item.src ?? '', alt: item.alt })),
    hrefs: tags(markup, 'a').map((item) => item.href).filter(Boolean),
    jsonLd,
    text: text(main),
  }
}

function checkJsonLd(url, page) {
  if (!page.jsonLd.length) return error('json-ld', `${url} has no structured data`)
  const ids = new Set()
  const refs = new Set()
  const types = new Set()
  const walk = (node, depth = 0) => {
    if (Array.isArray(node)) return node.forEach((item) => walk(item, depth))
    if (!node || typeof node !== 'object') return
    const keys = Object.keys(node)
    if (node['@id'] && keys.length === 1) refs.add(node['@id'])
    else if (node['@id']) ids.add(node['@id'])
    if (node['@type']) [node['@type']].flat().forEach((type) => types.add(type))
    keys.forEach((key) => walk(node[key], depth + 1))
  }
  for (const json of page.jsonLd) {
    try {
      walk(JSON.parse(json))
    } catch {
      return error('json-ld', `${url} has structured data that is not valid JSON`)
    }
  }
  const missing = [...refs].filter((id) => !ids.has(id))
  if (missing.length) error('json-ld', `${url} refers to undefined ${missing.join(', ')}`)
  for (const type of ['Organization', 'WebSite']) if (!types.has(type)) error('json-ld', `${url} has no ${type}`)
  if (/\/(en-US|fr-CA)(\/about)?$/.test(url) && ids.size < 13) error('json-ld', `${url} does not name all 11 divisions`)
  if (types.has('Event')) error('json-ld', `${url} has Event data: check its date and address against the page first (lib/seo/cms-seo.ts)`)
  if (/\/case-study\/[^/]+$/.test(url) && !types.has('Article')) error('json-ld', `${url} has no Article`)
  if (!/\/(en-US|fr-CA)$/.test(url) && !types.has('BreadcrumbList')) error('json-ld', `${url} has no BreadcrumbList`)
  return types
}

const GENERIC_ALT = /^(image|img|photo|picture|icon|logo|gradient-?bg|bg|shape|banner|thumbnail|avatar|hero|slide|\d+)$/i

/** Checks on what the page shows. They also run on pages that are left out of the sitemap. */
function checkContent(url, page) {
  const h1 = page.headings.filter((item) => item.level === 1)
  if (h1.length !== 1) error('h1', `${url} has ${h1.length}: ${h1.map((item) => item.text.slice(0, 50)).join(' / ')}`)
  if (h1.length === 1 && !h1[0].text) error('h1', `${url} has an empty H1`)
  const empty = page.headings.filter((item) => item.level > 1 && !item.text)
  if (empty.length) warn('empty heading', `${url} has ${empty.length}`)
  let previous = 0
  const skipped = page.headings.find((item) => {
    const jump = previous > 0 && item.level > previous + 1
    previous = item.level
    return jump
  })
  if (skipped) warn('heading order', `${url} jumps to h${skipped.level} "${skipped.text.slice(0, 50)}"`)
  if (/(^|\s)0 ?\+/.test(page.text)) error('statistics', `${url} shows 0+ in the server HTML`)
  if (/lorem ipsum|available have suffered|\bRivor\b|asdf|these alternatives can add/i.test(`${page.text} ${page.description}`)) error('placeholder text', url)

  const noAlt = page.images.filter((item) => item.alt === undefined)
  const generic = page.images.filter((item) => GENERIC_ALT.test(item.alt?.trim() ?? ''))
  if (noAlt.length) error('image alt', `${url} has ${noAlt.length} images without alt: ${noAlt[0].src.slice(0, 80)}`)
  if (generic.length) warn('generic alt', `${url}: ${[...new Set(generic.map((item) => item.alt))].join(', ')}`)
  if (page.text.split(' ').length < 120) warn('thin content', `${url} has ${page.text.split(' ').length} words in the HTML`)
}

async function auditMain() {
  const robots = await get(`${SITE}/robots.txt`)
  expect(robots.status === 200 && /text\/plain/.test(robots.headers.get('content-type')), 'robots.txt', `status ${robots.status}`)
  expect(robots.body.includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt sitemap line', 'does not name the sitemap')
  expect(!/^Disallow: \/$/m.test(robots.body), 'robots.txt allows crawling', 'blocks the whole site')

  const map = await get(`${SITE}/sitemap.xml`)
  expect(map.status === 200 && /xml/.test(map.headers.get('content-type')), 'sitemap.xml', `status ${map.status}`)
  const entries = [...map.body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => ({
    url: decode(entry.match(/<loc>(.*?)<\/loc>/)?.[1]),
    lastmod: entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
    alternates: Object.fromEntries(tags(entry, 'xhtml:link').map((item) => [item.hreflang, item.href])),
  }))
  const urls = entries.map((entry) => entry.url)
  expect(urls.length > 0, 'sitemap has pages', 'is empty')
  expect(new Set(urls).size === urls.length, 'sitemap has no duplicates', 'lists an address twice')
  for (const url of urls) if (!url.startsWith(`${SITE}/`)) error('sitemap', `${url} is on another host`)
  for (const { url, lastmod } of entries) {
    if (lastmod && Number.isNaN(Date.parse(lastmod))) error('sitemap', `${url} has an invalid date ${lastmod}`)
    if (lastmod && Date.parse(lastmod) > Date.now() + 86_400_000) warn('sitemap', `${url} has a date in the future`)
  }

  const pages = new Map()
  await pool(urls, async (url) => {
    const response = await get(url)
    if (response.status !== 200) return error('status', `${url} in the sitemap answers ${response.status} ${response.failure ?? ''}`)
    if (/noindex/.test(response.headers.get('x-robots-tag') ?? '')) error('robots', `${url} is in the sitemap but noindex`)
    pages.set(url, parsePage(response.body))
  })

  const seen = { title: new Map(), description: new Map() }
  for (const [url, page] of pages) {
    const locale = url.split('/')[3]
    if (page.canonicals.length !== 1) error('canonical', `${url} has ${page.canonicals.length} canonicals`)
    else if (page.canonicals[0] !== url) error('canonical', `${url} → ${page.canonicals[0]}`)
    if (/noindex/.test(page.robots)) error('robots', `${url} is in the sitemap but noindex`)
    if (page.lang !== locale) error('language', `${url} has <html lang="${page.lang}">`)

    const alternates = entries.find((entry) => entry.url === url).alternates
    if (JSON.stringify(Object.entries(page.hreflang).sort()) !== JSON.stringify(Object.entries(alternates).sort())) {
      error('hreflang', `${url} has different languages in the page and in the sitemap`)
    }
    for (const [lang, target] of Object.entries(page.hreflang)) {
      const other = pages.get(target)
      if (!other) error('hreflang', `${url} names ${lang} ${target}, which is not an indexable page`)
      else if (!Object.values(other.hreflang).includes(url)) error('hreflang', `${target} does not link back to ${url}`)
    }
    if (Object.keys(page.hreflang).length && !page.hreflang['x-default']) error('hreflang', `${url} has no x-default`)

    if (!page.title) error('title', `${url} has none`)
    else if (page.title.length > 75) warn('title length', `${url} ${page.title.length}: ${page.title}`)
    if (!page.description) error('description', `${url} has none`)
    else if (page.description.length < 50) warn('description length', `${url} ${page.description.length}: ${page.description}`)
    for (const key of ['title', 'description']) {
      if (!page[key]) continue
      const id = `${locale} ${page[key]}`
      if (seen[key].has(id)) error(`unique ${key}`, `${url} and ${seen[key].get(id)}: ${page[key].slice(0, 90)}`)
      else seen[key].set(id, url)
    }

    if (page.og.url !== url) error('open graph', `${url} has og:url ${page.og.url}`)
    if (!page.og.title || !page.og.description || !page.og.image) error('open graph', `${url} lacks title, description or image`)
    if (page.twitter !== 'summary_large_image') error('twitter card', `${url} has ${page.twitter}`)
    checkJsonLd(url, page)

    checkContent(url, page)
  }

  // The French address must show French: compare its sentences with the English page.
  const languageOverlap = {}
  for (const [url, page] of pages) {
    if (!url.startsWith(`${SITE}/fr-CA`)) continue
    const english = pages.get(url.replace('/fr-CA', '/en-US'))
    if (!english) continue
    const share = englishShare(page, english)
    languageOverlap[url.slice(SITE.length + 6) || '/'] = Math.round(share * 100)
    if (share >= 0.9) error('untranslated', `${url}: ${Math.round(share * 100)}% of the text is the same as in English; add it to lib/seo/translation-status.ts`)
    else if (share > 0.5) warn('partly English', `${url}: ${Math.round(share * 100)}% of the text is the same as in English`)
  }

  const listed = auditRouteList()
  const leftOut = await auditLeftOut(pages, listed)
  await Promise.all([auditLinks(pages, leftOut), auditRules(urls)])
  await pool([...new Set([...pages.values()].map((page) => page.og.image).filter(Boolean))], async (image) => {
    const response = await get(image)
    if (response.status !== 200 || !/^image\//.test(response.headers.get('content-type') ?? '')) {
      error('open graph image', `${image} answers ${response.status}`)
    }
  })
  return { pages, languageOverlap, leftOut }
}

function englishShare(french, english) {
  const words = (page) => page.text.toLowerCase().match(/[\p{L}']+/gu) ?? []
  const groups = (list) => list.slice(4).map((_, index) => list.slice(index, index + 5).join(' '))
  const source = new Set(groups(words(english)))
  const target = groups(words(french))
  return target.length ? target.filter((group) => source.has(group)).length / target.length : 0
}

/**
 * Leaving a page out of the sitemap must never hide a problem. Every public page file is opened in both languages, and
 * a page that is left out needs a reason this function can confirm: the same text as the page it names as canonical, or
 * noindex on a list or placeholder with next to no text of its own.
 */
async function auditLeftOut(pages, listed) {
  const leftOut = new Map()
  const candidates = listed.flatMap((route) => LOCALES.map((locale) => `${SITE}/${locale}${route === '/' ? '' : route}`))
  await pool(candidates.filter((url) => !pages.has(url)), async (url) => {
    const response = await get(url)
    if (response.status !== 200) return error('status', `${url} answers ${response.status} ${response.failure ?? ''}`)
    const page = parsePage(response.body)
    leftOut.set(url, page)
    checkContent(url, page)
    const canonical = page.canonicals[0]
    const noindex = /noindex/.test(page.robots) || /noindex/.test(response.headers.get('x-robots-tag') ?? '')
    if (noindex) {
      const words = page.text.split(' ').length
      if (words > 150) error('wrongly left out', `${url} is noindex but has ${words} words`)
      else warn('left out: empty', `${url} is noindex, ${words} words`)
    } else if (canonical !== url && pages.has(canonical)) {
      const share = Math.round(englishShare(page, pages.get(canonical)) * 100)
      if (share < 90) error('wrongly left out', `${url} points to ${canonical} but only ${share}% of the text is the same`)
      else if (page.jsonLd.join() !== pages.get(canonical).jsonLd.join()) error('json-ld', `${url} describes ${canonical} differently than that page does`)
      else warn('left out: untranslated', `${url}: ${share}% of the text is the same as in English`)
    } else error('wrongly left out', `${url} is indexable but not in the sitemap`)
  })
  return leftOut
}

async function auditLinks(pages, leftOut) {
  const from = new Map()
  for (const [url, page] of [...pages, ...leftOut]) {
    for (const href of new Set(page.hrefs)) {
      if (/^(mailto:|tel:|#|javascript:)/.test(href)) continue
      const target = new URL(href, url).href.split('#')[0]
      if (!target.startsWith(SITE)) continue
      const route = new URL(target).pathname
      if (/\.\w{2,5}$/.test(route)) continue
      if (!/^\/(en-US|fr-CA)(\/|$)/.test(route)) {
        error('link without language', `${url} → ${href}`)
        continue
      }
      if (route.split('/')[1] !== url.split('/')[3] && page.hrefs.filter((item) => item === href).length > 3) {
        warn('link to other language', `${url} → ${href}`)
      }
      if (!from.has(target)) from.set(target, url)
    }
  }
  await pool([...from.keys()].filter((target) => !pages.has(target) && !leftOut.has(target)), async (target) => {
    const { status, headers } = await get(target)
    if (status >= 300 && status < 400) warn('link to redirect', `${from.get(target)} → ${target} → ${headers.get('location')}`)
    else if (status !== 200) error('broken link', `${from.get(target)} → ${target} answers ${status}`)
  })
  const orphans = [...pages.keys()].filter((url) => !from.has(url) && !/\/(en-US|fr-CA)$/.test(url))
  for (const url of orphans) warn('orphan', `${url} has no link in any page's HTML`)
}

async function auditRules(urls) {
  const locale = LOCALES[0]
  const redirects = {
    '/rfq': `/${locale}/quotation`,
    '/case-studies': `/${locale}/case-study`,
    ...Object.fromEntries(
      LOCALES.flatMap((item) => [
        [`/${item}/rfq`, `/${item}/quotation`],
        [`/${item}/case-studies`, `/${item}/case-study`],
        [`/${item}/softwarewow`, `/${item}/software`],
        [`/${item}/wowmarketing`, `/${item}/marketing`],
      ]),
    ),
  }
  await pool(Object.entries(redirects), async ([source, target]) => {
    const { status, headers } = await get(`${SITE}${source}?utm=1`)
    const location = new URL(headers.get('location') ?? '/', base)
    expect(status === 308 && location.pathname === target && location.search === '?utm=1', `redirect ${source}`, `${status} ${location.href}`)
    expect((await get(`${SITE}${target}`)).status === 200, `target ${target}`, 'is not a page')
  })
  if (live) {
    const { status, headers } = await get('https://www.wow.onl/en-US/about?utm=1')
    const location = headers.get('location')
    expect(location === `${SITE}/en-US/about?utm=1`, 'www keeps path and query', String(location))
    if (status !== 308 && status !== 301) warn('www redirect', `is temporary (${status}); set it to 308 in Vercel → Domains`)
  }

  const hidden = ['/home-02', '/seo-agency', '/password', '/clientportal', '/changelog', '/pricing']
  await pool(hidden, async (route) => {
    const { status, headers } = await get(`${SITE}/${locale}${route}`)
    expect(status === 404 || /noindex/.test(headers.get('x-robots-tag') ?? ''), `noindex ${route}`, `${status} and indexable`)
    expect(!urls.includes(`${SITE}/${locale}${route}`), `sitemap leaves out ${route}`, 'is listed')
  })
  await pool(['/no-such-page', '/blog/no-such-article', '/event/no-such-event', '/case-study/no-such-project'], async (route) => {
    const { status } = await get(`${SITE}/${locale}${route}`)
    expect(status === 404, `404 for ${route}`, `answers ${status}`)
  })
}

/** Only in the repository: every public page file has to be in lib/seo/public-routes.ts. */
function auditRouteList() {
  if (!existsSync('app/[locale]') || !existsSync('lib/seo/public-routes.ts')) return []
  const listed = new Set([...readFileSync('lib/seo/public-routes.ts', 'utf8').matchAll(/^ {2}'(.+)',$/gm)].map(([, item]) => item))
  const policy = readFileSync('lib/seo/page-policy.ts', 'utf8')
  const ignored = [...policy.matchAll(/'(\/[^'$]+)'/g)].map(([, item]) => item).filter((item) => item !== '/services')
  const walk = (folder, route) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      if (entry.isDirectory() && !/^[[_]/.test(entry.name)) walk(path.join(folder, entry.name), `${route}/${entry.name}`)
      if (entry.name !== 'page.tsx') continue
      const publicPath = route.replace(/^\/wowmarketing/, '/marketing').replace(/^\/softwarewow/, '/software') || '/'
      const skip = /^\/home-\d+/.test(publicPath) || publicPath === '/industries' || ignored.some((item) => publicPath.startsWith(item))
      if (!skip && !listed.has(publicPath)) error('route list', `${publicPath} is missing from lib/seo/public-routes.ts`)
    }
  }
  walk('app/[locale]', '')
  return [...listed]
}

async function auditSubdomain(name, origin) {
  const publicOrigin = `https://${name}.wow.onl`
  const robots = await get(`${origin}/robots.txt`)
  expect(robots.status === 200 && /text\/plain/.test(robots.headers.get('content-type')), `${name} robots.txt`, `status ${robots.status}`)
  const home = await get(`${origin}/`)
  expect(home.status === 200, `${name} home`, `status ${home.status}`)
  const page = parsePage(home.body)
  expect(page.canonicals[0]?.replace(/\/$/, '') === publicOrigin, `${name} canonical`, String(page.canonicals[0]))
  expect(page.headings.filter((item) => item.level === 1).length === 1, `${name} h1`, 'is not exactly one')
  const wrong = page.hrefs.filter((href) => /^\/(en-US|fr-CA)(\/|$)/.test(href))
  expect(!wrong.length, `${name} marketing links leave for ${SITE}`, wrong.slice(0, 5).join(', '))
  await pool([...new Set(page.hrefs.filter((href) => href.startsWith(`${SITE}/`)))], async (href) => {
    const { status } = await get(href)
    if (status !== 200) error(`${name} link`, `${href} answers ${status}`)
  })

  if (name === 'help') {
    const map = await get(`${origin}/sitemap.xml`)
    expect(map.status === 200, 'help sitemap.xml', `status ${map.status}`)
    const urls = [...map.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => decode(url))
    await pool(urls, async (url) => {
      const response = await get(origin + url.slice(publicOrigin.length))
      if (response.status !== 200) return error('help status', `${url} answers ${response.status}`)
      const article = parsePage(response.body)
      if (article.canonicals[0]?.replace(/\/$/, '') !== url.replace(/\/$/, '')) error('help canonical', `${url} → ${article.canonicals[0]}`)
      if (article.headings.filter((item) => item.level === 1).length !== 1) error('help h1', url)
      if (!article.description) error('help description', url)
      if (/(^|\/)(x+|test|demo|sample|asdf)(\/|$)/i.test(new URL(url).pathname)) warn('help test content', url)
      if (/\/[^/]+\/[^/]+$/.test(new URL(url).pathname) && !article.jsonLd.length) error('help json-ld', url)
    })
  }
}

/** Private systems must refuse visitors who are not signed in. */
async function auditPrivate() {
  for (const route of ['/api/helpdesk-agent', '/api/help/admin', '/api/helpwell/admin/articles', '/api/support-tickets/1/attachments/1']) {
    const { status } = await get(`${SITE}${route}`)
    expect([401, 403, 404, 405].includes(status), `private ${route}`, `answers ${status} without signing in`)
  }
  for (const route of ['/admin/helpwell', '/helpdesk']) {
    const { headers, status, body } = await get(`${SITE}${route}`)
    const noindex = /noindex/.test(headers.get('x-robots-tag') ?? '') || /noindex/.test(parsePage(body).robots)
    expect(status >= 300 || noindex, `noindex ${route}`, 'can be indexed')
  }
}

const started = Date.now()
const [main] = await Promise.all([
  auditMain(),
  helpBase && auditSubdomain('help', helpBase),
  supportBase && auditSubdomain('support', supportBase),
  auditPrivate(),
])

const count = (level) => findings.filter((item) => item.level === level).length
for (const level of ['warning', 'error']) {
  const groups = Object.groupBy(findings.filter((item) => item.level === level), (item) => item.check)
  for (const [check, items] of Object.entries(groups)) {
    console.log(`\n${level.toUpperCase()} ${check} (${items.length})`)
    for (const item of items.slice(0, 12)) console.log(`  ${item.message}`)
    if (items.length > 12) console.log(`  … ${items.length - 12} more (use --json)`)
  }
}
console.log(`\n${base}: ${main.pages.size} pages in the sitemap, ${main.leftOut.size} tested but left out, ${passed.length} site checks passed, ${count('error')} errors, ${count('warning')} warnings, ${Math.round((Date.now() - started) / 1000)}s`)

if (arg('json')) {
  const pages = Object.fromEntries([...main.pages].map(([url, { text: body, hrefs, ...page }]) => [url, { ...page, words: body.split(' ').length, links: hrefs.length }]))
  writeFileSync(arg('json'), JSON.stringify({ base, findings, passed, languageOverlap: main.languageOverlap, pages }, null, 2))
}
process.exitCode = count('error') ? 1 : 0
