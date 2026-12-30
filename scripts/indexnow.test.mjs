/** Tests for lib/indexnow. Every network call is faked: nothing is sent to IndexNow. Run: npm run test:indexnow */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { beforeEach, mock, test } from 'node:test'
import { pathToFileURL } from 'node:url'

// Lets Node load the project's TypeScript files with their "@/" imports.
registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL?.includes('/node_modules/') || !/^(@\/|\.)/.test(specifier)) return next(specifier, context)
    const base = specifier.startsWith('@/') ? pathToFileURL(`${process.cwd()}/${specifier.slice(2)}`) : new URL(specifier, context.parentURL)
    const found = ['', '.ts', '.tsx', '/index.ts'].map((end) => new URL(base.href + end)).find((url) => /\.\w+$/.test(url.pathname) && existsSync(url))
    return found ? next(found.href, found.pathname.endsWith('.json') ? { ...context, importAttributes: { type: 'json' } } : context) : next(specifier, context)
  },
})

process.env.VERCEL_ENV = 'production'
delete process.env.HELPWELL_DATABASE_URL
const { submittableUrl } = await import('@/lib/indexnow/urls.ts')
const { INDEXNOW_KEY } = await import('@/lib/indexnow/client.ts')
const { notifyIndexNow, retryIndexNow } = await import('@/lib/indexnow/notify.ts')
const { contentHash } = await import('@/lib/indexnow/inspect-page.ts')
const { changeFromStrapi } = await import('@/lib/indexnow/strapi-event.ts')
const { hasSecret } = await import('@/lib/indexnow/auth.ts')

const html = (url, text, extra = '') =>
  `<html><head><title>T</title><link rel="canonical" href="${url}"/>${extra}</head><body><header>${Math.random()}</header><main class="x${Math.random()}">${text}</main><script>${Math.random()}</script></body></html>`

let site, sent, answers
let counter = 0
/** A new address per test: the store remembers earlier ones. */
const page = (text = 'Hello', extra) => {
  const url = `https://wow.onl/en-US/blog/test-${++counter}`
  site.set(url, () => new Response(html(url, text, extra)))
  return url
}

beforeEach(() => {
  mock.restoreAll()

  mock.timers.reset()
  site = new Map()
  sent = []
  answers = []
  process.env.VERCEL_ENV = 'production'
  for (const level of ['info', 'warn', 'error']) mock.method(console, level, () => {})
  mock.method(globalThis, 'fetch', async (input, init) => {
    const url = String(input)
    if (url === 'https://api.indexnow.org/indexnow') {
      sent.push(JSON.parse(init.body))
      const answer = answers.shift() ?? 200
      if (answer instanceof Error) throw answer
      return typeof answer === 'number' ? new Response('', { status: answer }) : answer
    }
    return site.get(url)?.() ?? new Response('', { status: 404 })
  })
})

test('key file holds only the key', () => {
  assert.equal(readFileSync(`public/${INDEXNOW_KEY}.txt`, 'utf8'), INDEXNOW_KEY)
})

test('only public addresses of wow.onl and help.wow.onl are accepted', () => {
  assert.equal(submittableUrl('https://wow.onl/en-US/about/'), 'https://wow.onl/en-US/about')
  assert.equal(submittableUrl('https://help.wow.onl/faq/common-questions'), 'https://help.wow.onl/faq/common-questions')
  for (const url of [
    'not a url', 'http://wow.onl/en-US/about', 'http://localhost:3000/en-US', 'https://front-git-main.vercel.app/en-US',
    'https://www.wow.onl/en-US', 'https://support.wow.onl/', 'https://wow.onl.evil.test/en-US', 'https://user@wow.onl/en-US',
    'https://wow.onl/about', 'https://wow.onl/en-US/about?ticket=1', 'https://wow.onl/api/helpdesk', 'https://wow.onl/admin/helpwell',
    'https://wow.onl/helpdesk', 'https://wow.onl/en-US/clientportal', 'https://wow.onl/en-US/password', 'https://wow.onl/en-US/pricing',
    'https://help.wow.onl/admin/helpwell', 'https://help.wow.onl/api/helpwell', 'https://help.wow.onl/search', 'https://wow.onl/sitemap.xml',
  ]) assert.equal(submittableUrl(url), null, url)
})

test('a changed page is sent once with host, key and key file', async () => {
  const url = page()
  const result = await notifyIndexNow({ changed: [url, `${url}/`, url] })
  assert.deepEqual(result.sent, [url])
  assert.deepEqual(sent, [{ host: 'wow.onl', key: INDEXNOW_KEY, keyLocation: `https://wow.onl/${INDEXNOW_KEY}.txt`, urlList: [url] }])
  await notifyIndexNow({ changed: [url] })
  assert.equal(sent.length, 1, 'unchanged page is not sent again')
})

test('two simultaneous events send a page once', async () => {
  const url = page()
  await Promise.all([notifyIndexNow({ changed: [url] }), notifyIndexNow({ changed: [url] })])
  assert.equal(sent.length, 1)
})

test('many addresses travel in one request per host', async () => {
  const help = 'https://help.wow.onl/faq/batch'
  site.set(help, () => new Response(html(help, 'x')))
  await notifyIndexNow({ changed: [page(), page(), page(), help] })
  assert.deepEqual(sent.map((item) => [item.host, item.urlList.length]), [['wow.onl', 3], ['help.wow.onl', 1]])
})

test('a page changed again too soon waits for the retry', async () => {
  mock.timers.enable({ apis: ['Date'], now: Date.now() })
  const url = page('one')
  await notifyIndexNow({ changed: [url] })
  site.set(url, () => new Response(html(url, 'two')))
  await notifyIndexNow({ changed: [url] })
  assert.equal(sent.length, 1)
  mock.timers.tick(11 * 60_000)
  assert.deepEqual((await retryIndexNow()).sent, [url])
  assert.deepEqual((await retryIndexNow()).sent, [])
})

test('drafts, noindex, untranslated and never-public pages are not sent; failing pages are not guessed', async () => {
  const noindex = page('x', '<meta name="robots" content="noindex"/>')
  const french = 'https://wow.onl/fr-CA/blog/english-text'
  site.set(french, () => new Response(html('https://wow.onl/en-US/blog/english-text', 'x')))
  const broken = 'https://wow.onl/en-US/blog/broken'
  site.set(broken, () => new Response('', { status: 500 }))
  const result = await notifyIndexNow({ changed: [noindex, french, broken, 'https://wow.onl/en-US/blog/draft'] })
  assert.equal(sent.length, 0)
  assert.equal(Object.keys(result.skipped).length, 4)
})

test('a removed page is sent once', async () => {
  const url = 'https://wow.onl/en-US/blog/removed'
  assert.deepEqual((await notifyIndexNow({ changed: [url], wasPublic: [url] })).sent, [url])
  assert.deepEqual((await notifyIndexNow({ changed: [url], wasPublic: [url] })).sent, [])
})

test('the first deployment check only records; the next one sends what changed', async () => {
  mock.timers.enable({ apis: ['Date'], now: Date.now() })
  const [one, two] = [page('one'), page('two')]
  assert.equal((await notifyIndexNow({ check: [one, two] })).baseline, 2)
  assert.equal(sent.length, 0)
  site.set(two, () => new Response(html(two, 'changed')))
  assert.deepEqual((await notifyIndexNow({ check: [one, two] })).sent, [two])
})

test('neighbours of a changed page are sent only when they disappeared', async () => {
  const neighbour = page('old card')
  await notifyIndexNow({ check: [neighbour] })
  site.set(neighbour, () => new Response(html(neighbour, 'new card')))
  const renamed = 'https://wow.onl/en-US/blog/old-name'
  assert.deepEqual((await notifyIndexNow({ maybeGone: [neighbour, renamed], wasPublic: [neighbour, renamed] })).sent, [renamed])
})

test('styles, scripts, header and footer do not count as a change', () => {
  assert.equal(contentHash(html('u', 'same')), contentHash(html('u', 'same')))
  const link = '<link rel="icon" href="/i.png"/>'
  assert.equal(contentHash(html('u', 'same', link)), contentHash(html('u', `${link}same`)), 'head tags streamed late')
  assert.notEqual(contentHash(html('u', 'same')), contentHash(html('u', 'different')))
})

for (const status of [200, 202]) {
  test(`${status} counts as sent`, async () => {
    answers = [status]
    const url = page()
    assert.deepEqual((await notifyIndexNow({ changed: [url] })).sent, [url])
  })
}

for (const status of [400, 403, 422]) {
  test(`${status} is logged and not repeated`, async () => {
    answers = [status]
    const url = page()
    assert.deepEqual((await notifyIndexNow({ changed: [url] })).failed, [url])
    assert.equal(sent.length, 1)
    assert.deepEqual((await retryIndexNow()).sent, [])
    assert.deepEqual((await notifyIndexNow({ changed: [url] })).sent, [url], 'the next real change can be sent')
  })
}

test('429 with a long Retry-After is left to the daily retry', async () => {
  mock.timers.enable({ apis: ['Date'], now: Date.now() })
  answers = [new Response('', { status: 429, headers: { 'retry-after': '3600' } })]
  const url = page()
  assert.deepEqual((await notifyIndexNow({ changed: [url] })).failed, [url])
  assert.equal(sent.length, 1)
  assert.deepEqual((await retryIndexNow()).sent, [], 'not before the time asked for')
  mock.timers.tick(3_601_000)
  assert.deepEqual((await retryIndexNow()).sent, [url])
})

test('short outages are repeated at most three times and never throw', async () => {
  answers = [new Response('', { status: 429, headers: { 'retry-after': '0' } }), new TypeError('fetch failed'), 200]
  const url = page()
  assert.deepEqual((await notifyIndexNow({ changed: [url] })).sent, [url])
  assert.equal(sent.length, 3)
  answers = [503, 503, 503, 200]
  assert.equal((await notifyIndexNow({ changed: [page()] })).failed.length, 1)
  assert.equal(sent.length, 6)
})

test('previews, local servers and the off switch send nothing', async () => {
  for (const env of ['preview', 'development', '']) {
    process.env.VERCEL_ENV = env
    await notifyIndexNow({ changed: [page()] })
  }
  process.env.VERCEL_ENV = 'production'
  process.env.INDEXNOW_DISABLED = '1'
  await notifyIndexNow({ changed: [page()] })
  delete process.env.INDEXNOW_DISABLED
  assert.equal(fetch.mock.callCount(), 0)
})

test('the secret is required and fails closed', () => {
  const call = (value) => new Request('https://wow.onl', { headers: value ? { authorization: value } : {} })
  const secret = 's'.repeat(32)
  delete process.env.INDEXNOW_WEBHOOK_SECRET
  assert.equal(hasSecret(call(`Bearer ${secret}`), 'INDEXNOW_WEBHOOK_SECRET'), false)
  process.env.INDEXNOW_WEBHOOK_SECRET = 'short'
  assert.equal(hasSecret(call('Bearer short'), 'INDEXNOW_WEBHOOK_SECRET'), false)
  process.env.INDEXNOW_WEBHOOK_SECRET = secret
  assert.equal(hasSecret(call(), 'INDEXNOW_WEBHOOK_SECRET'), false)
  assert.equal(hasSecret(call(`Bearer ${'x'.repeat(32)}`), 'INDEXNOW_WEBHOOK_SECRET'), false)
  assert.equal(hasSecret(call(`Bearer ${secret}`), 'INDEXNOW_WEBHOOK_SECRET'), true)
})

test('Strapi types lead to their public pages', () => {
  const pages = (model, entry = {}, event = 'entry.publish') => changeFromStrapi({ event, model, entry })?.changed
  const en = (path) => [`https://wow.onl/en-US${path}`]
  assert.deepEqual(pages('superagency-blog-post', { slug: 'a' }), en('/blog/a'))
  assert.deepEqual(pages('superagency-blog-post', { slug: 'a', locale: 'fr-CA' }), ['https://wow.onl/fr-CA/blog/a'])
  assert.deepEqual(pages('wowsuperagencyproject', { slug: 'x', title: 'X' }), en('/case-study/x'))
  assert.deepEqual(pages('wowmarketing-landing-page'), en('/marketing'))
  assert.deepEqual(pages('wowmarketing-svc-local-seo-page'), en('/marketing/services/local-seo'))
  assert.deepEqual(pages('wowwebsites-svc-landing-pages-page'), en('/websites/services/landing-pages'))
  assert.deepEqual(pages('softwarewow-sol-connect-my-tools-page'), en('/software/solutions/connect-my-tools'))
  assert.deepEqual(pages('wowintelligence-uc-sales-page'), en('/intelligence/use-cases/sales'))
  assert.deepEqual(pages('superagency-page-locations'), en('/locations'))
  assert.deepEqual(pages('superagency-page-healthcare-and-wellness'), en('/industries/healthcare-and-wellness'))
  assert.deepEqual(pages('superagency-footer-resource-page', { pageKey: 'services' }), en('/services'))
  assert.ok(changeFromStrapi({ event: 'entry.publish', model: 'superagency-faq', entry: {} }).check.includes('https://wow.onl/fr-CA/faq'))
  assert.deepEqual(changeFromStrapi({ event: 'entry.publish', model: 'superagency-footer', entry: {} }), { tags: ['strapi:superagency-footer'], changed: [], check: [] })
  assert.equal(changeFromStrapi({ event: 'entry.update', model: 'superagency-blog-post', entry: { slug: 'a', publishedAt: null } }), null, 'draft')
  assert.equal(changeFromStrapi({ event: 'media.update', model: 'x', entry: {} }), null)
})
