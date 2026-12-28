import { assertSameOrigin } from '@helpwell/core/api'
import matter from 'gray-matter'

import { defaultLocale, type Locale } from '@/i18n/config'
import { isHelpKbAdmin } from '@/lib/help-kb/admin-auth'
import {
  getHelpKbArticleTranslation,
  listHelpKbArticleTranslations,
  saveHelpKbArticleTranslation,
} from '@/lib/help-kb/article-translations'
import { loadHelpKbArticles } from '@/lib/help-kb/articles'
import {
  articleSlug,
  EDITOR_BUTTON_ROW,
  escapeHtml,
  KNOWLEDGE_PATH,
  withArticleEditorFields,
} from '@/lib/help-kb/editor-fields'
import { nativeLanguageName, translationLocales } from '@/lib/help-kb/locale'
import { getHelpKbRuntime } from '@/lib/help-kb/runtime'
import type { HelpKbArticle, HelpKbStatus } from '@/lib/help-kb/types'

type Dashboard = (request: Request) => Promise<Response>

/** Which language the editor shows: `?edit=1&lang=fr-CA`. English has no parameter. */
const LANG = 'lang'
/** Sent by the language button on a new article, which must be saved before it can have a second language. */
const NEXT_LANGUAGE = 'wowNextLanguage'
const EDITOR_FORM = /<form\b[^>]*\bid="db-editor"[^>]*>/

const STATUS_LABELS: Record<HelpKbStatus, string> = {
  draft: 'draft',
  published: 'published',
  archived: 'archived',
}

type Fields = {
  title: string
  description: string
  body: string
  slug: string
  seoTitle: string
  seoDescription: string
  status: HelpKbStatus
}

const EMPTY: Fields = {
  title: '',
  description: '',
  body: '',
  slug: '',
  seoTitle: '',
  seoDescription: '',
  status: 'draft',
}

function editorUrl(slug: string, locale: Locale, extra = ''): string {
  const lang = locale === defaultLocale ? '' : `&${LANG}=${locale}`
  return `${KNOWLEDGE_PATH}${slug.split('/').map(encodeURIComponent).join('/')}?edit=1${lang}${extra}`
}

function htmlResponse(body: string, response: Response, status = response.status): Response {
  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(body, { status, headers })
}

const LANGUAGE_BUTTON = 'class="db-btn" style="text-decoration:none"'
const CURRENT_BUTTON =
  'class="db-btn" aria-current="true" style="text-decoration:none;background:#615cce;border-color:#615cce;color:#fff"'

/** The English / Français switch above the editor. */
async function languageBar(slug: string | null, current: Locale, english: HelpKbStatus | null): Promise<string> {
  const translations = slug ? await listHelpKbArticleTranslations() : []
  const buttons = [defaultLocale, ...translationLocales].map((locale) => {
    const name = escapeHtml(nativeLanguageName(locale))
    const status =
      locale === defaultLocale
        ? english
        : translations.find((item) => item.articleSlug === slug && item.locale === locale)?.status
    const label = slug ? `${name} · ${status ? STATUS_LABELS[status] : 'not written yet'}` : name
    if (locale === current) return `<span ${CURRENT_BUTTON}>${label}</span>`
    if (slug) return `<a ${LANGUAGE_BUTTON} href="${escapeHtml(editorUrl(slug, locale))}">${label}</a>`
    return `<button type="submit" form="db-editor" name="${NEXT_LANGUAGE}" value="${locale}" ${LANGUAGE_BUTTON}>Save and add ${name}</button>`
  })
  const hint = slug
    ? 'Each language has its own text and status. Save before you switch.'
    : 'Write the English version first. The other language is added to the same article after it is saved.'
  return `<div role="group" aria-label="Article language" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 14px">${buttons.join('')}<span class="db-field__hint">${hint}</span></div>`
}

function insertBeforeForm(html: string, markup: string): string {
  const form = EDITOR_FORM.exec(html)
  return form ? html.slice(0, form.index) + markup + html.slice(form.index) : html
}

function textField(label: string, name: string, value: string, hint: string): string {
  return `<label class="db-field"><span class="db-field__label">${label}</span><input class="db-input" type="text" name="${name}" value="${escapeHtml(value)}"><span class="db-field__hint">${hint}</span></label>`
}

function notice(tone: 'good' | 'bad', text: string): string {
  return `<div class="db-notice db-notice--${tone}" role="${tone === 'bad' ? 'alert' : 'status'}">${escapeHtml(text)}</div>`
}

/** The article's text in its other languages, for the editor to offer their images and documents. */
async function otherLanguages(article: HelpKbArticle, current: Locale, startWithFiles = false): Promise<string> {
  const others = (await listHelpKbArticleTranslations())
    .filter((item) => item.articleSlug === article.slug && item.locale !== current)
    .map((item) => ({ language: nativeLanguageName(item.locale), body: item.body }))
  if (current !== defaultLocale) {
    others.unshift({ language: nativeLanguageName(defaultLocale), body: await englishBody(article) })
  }
  if (!others.length) return ''
  return `<div hidden data-wow-help-other-languages="${escapeHtml(JSON.stringify(others))}"${startWithFiles ? ' data-start-with-files' : ''}></div>`
}

/**
 * HelpWell's own editor page, filled with this language. Asking HelpWell for a preview of the text
 * gives the same toolbar, image tools and preview as English, and stores nothing.
 */
async function renderEditor(
  request: Request,
  dashboard: Dashboard,
  article: HelpKbArticle,
  locale: Locale,
  fields: Fields,
  options: { dirty?: boolean; notice?: string; status?: number; canCopy?: boolean; startWithFiles?: boolean } = {},
): Promise<Response> {
  const url = new URL(editorUrl(article.slug, defaultLocale), request.url)
  const headers = new Headers()
  for (const name of ['cookie', 'authorization', 'host', 'accept', 'accept-language']) {
    const value = request.headers.get(name)
    if (value) headers.set(name, value)
  }
  headers.set('content-type', 'application/x-www-form-urlencoded')
  const response = await dashboard(
    new Request(url, {
      method: 'POST',
      headers,
      body: new URLSearchParams({
        action: 'preview',
        // HelpWell refuses an empty title; the real value is put back below.
        title: fields.title || article.title,
        description: fields.description,
        status: fields.status,
        body: fields.body,
      }).toString(),
    }),
  )
  if (!(response.headers.get('content-type') ?? '').includes('text/html')) return response
  let html = await response.text()
  const form = EDITOR_FORM.exec(html)
  if (!form) return htmlResponse(html, response)

  const language = escapeHtml(nativeLanguageName(locale))
  let tag = form[0].replace(/\baction="[^"]*"/, () => `action="${escapeHtml(editorUrl(article.slug, locale))}"`)
  if (!options.dirty) tag = tag.replace(/\s*data-helpwell-dirty(="[^"]*")?/, '')
  html = html.slice(0, form.index) + tag + html.slice(form.index + form[0].length)
  html = html.replace(
    /(<input\b[^>]*\bname="title"[^>]*\bvalue=")[^"]*"/,
    (_all, start: string) => `${start}${escapeHtml(fields.title)}"`,
  )

  const extra = [
    textField(
      `Address (${language})`,
      'translationSlug',
      fields.slug,
      `The end of this version’s link: /${locale}/… Leave it empty to make it from the title. Links to an old address stop working after you change it.`,
    ),
    textField(`Title for Google (${language})`, 'seoTitle', fields.seoTitle, 'Leave empty to use the title above.'),
    textField(
      `Description for Google (${language})`,
      'seoDescription',
      fields.seoDescription,
      'Leave empty to use the description above.',
    ),
    '<p class="db-field__hint" style="margin:0 0 12px">Divisions, categories, tags, article type, related articles and visibility are shared with English.</p>',
  ].join('')
  const start = html.indexOf(tag)
  const buttons = html.indexOf(EDITOR_BUTTON_ROW, start)
  const at = buttons === -1 ? start + tag.length : buttons
  html = html.slice(0, at) + extra + html.slice(at)

  const copy = options.canCopy
    ? `<p style="margin:0 0 14px"><a ${LANGUAGE_BUTTON} href="${escapeHtml(editorUrl(article.slug, locale, '&copy=1'))}">Start from the English text too</a></p>`
    : ''
  html = insertBeforeForm(
    html,
    (options.notice ?? '') +
      (await languageBar(article.slug, locale, article.status)) +
      copy +
      (await otherLanguages(article, locale, options.startWithFiles)),
  )
  return htmlResponse(html, response, options.status ?? 200)
}

/** The English text as written, so its images keep pointing at the same files. */
async function englishBody(article: HelpKbArticle): Promise<string> {
  const { content } = await getHelpKbRuntime()
  const source = await content.readText(article.path)
  return source ? matter(source).content.trim() : ''
}

async function translationEditor(
  request: Request,
  dashboard: Dashboard,
  slug: string,
  locale: Locale,
): Promise<Response> {
  const articles = await loadHelpKbArticles({ includeDrafts: true, includePrivate: true })
  const article = articles.find((item) => item.slug === slug)
  if (!article)
    return dashboard(new Request(new URL(editorUrl(slug, defaultLocale), request.url), { headers: request.headers }))
  const existing = await getHelpKbArticleTranslation(slug, locale)
  const url = new URL(request.url)

  if (request.method !== 'POST') {
    const copying = !existing && url.searchParams.has('copy')
    const fields: Fields = existing
      ? { ...existing, seoTitle: existing.seoTitle ?? '', seoDescription: existing.seoDescription ?? '' }
      : copying
        ? { ...EMPTY, title: article.title, description: article.description, body: await englishBody(article) }
        : EMPTY
    return renderEditor(request, dashboard, article, locale, fields, {
      dirty: copying,
      canCopy: !existing && !copying,
      startWithFiles: !existing && !copying,
      notice: url.searchParams.has('saved')
        ? notice(
            'good',
            existing?.status === 'published'
              ? `Saved. Visitors who choose ${nativeLanguageName(locale)} see this version.`
              : 'Saved. Visitors do not see this version until you set its status to Published.',
          )
        : undefined,
    })
  }

  try {
    assertSameOrigin(request)
  } catch {
    return new Response('This request came from another site.', { status: 403 })
  }
  const form = await request.formData()
  const value = (name: string) => String(form.get(name) ?? '')
  const status = value('status')
  const fields: Fields = {
    title: value('title').trim(),
    description: value('description').trim(),
    body: value('body').replace(/\r\n/g, '\n'),
    slug: value('translationSlug').trim(),
    seoTitle: value('seoTitle').trim(),
    seoDescription: value('seoDescription').trim(),
    status: status === 'published' || status === 'archived' ? status : 'draft',
  }
  if (value('action') === 'preview') {
    return renderEditor(request, dashboard, article, locale, fields, { dirty: true })
  }
  try {
    await saveHelpKbArticleTranslation(
      { ...fields, articleSlug: slug, locale },
      articles.map((item) => item.slug),
    )
  } catch (error) {
    return renderEditor(request, dashboard, article, locale, fields, {
      dirty: true,
      status: 400,
      notice: notice('bad', `Not saved. ${error instanceof Error ? error.message : 'Please try again.'}`),
    })
  }
  return new Response(null, { status: 303, headers: { location: editorUrl(slug, locale, '&saved=1') } })
}

/** The article editor in every language: English through HelpWell, the others through the translations table. */
export async function withArticleLanguages(request: Request, dashboard: Dashboard): Promise<Response> {
  const url = new URL(request.url)
  if (!url.pathname.startsWith(KNOWLEDGE_PATH) || !isHelpKbAdmin(request)) {
    return withArticleEditorFields(request, dashboard)
  }
  const slug = articleSlug(url)
  const locale = translationLocales.find((item) => item === url.searchParams.get(LANG))
  if (slug && locale) return translationEditor(request, dashboard, slug, locale)

  let nextLanguage: Locale | undefined
  const type = request.headers.get('content-type') ?? ''
  if (request.method === 'POST' && !slug && /form-urlencoded|multipart\/form-data/i.test(type)) {
    const form = await request
      .clone()
      .formData()
      .catch(() => null)
    nextLanguage = translationLocales.find((item) => item === form?.get(NEXT_LANGUAGE))
  }

  const response = await withArticleEditorFields(request, dashboard)
  const location = response.headers.get('location')
  if (location) {
    const target = new URL(location, request.url)
    const saved = articleSlug(target)
    if (!nextLanguage || !saved || !target.searchParams.has('saved')) return response
    const headers = new Headers(response.headers)
    headers.set('location', editorUrl(saved, nextLanguage))
    return new Response(null, { status: response.status, headers })
  }
  if (!(response.headers.get('content-type') ?? '').includes('text/html')) return response
  const html = await response.text()
  if (!EDITOR_FORM.test(html)) return htmlResponse(html, response)
  const articles = slug ? await loadHelpKbArticles({ includeDrafts: true, includePrivate: true }) : []
  const article = articles.find((item) => item.slug === slug)
  const markup =
    (await languageBar(slug, defaultLocale, article?.status ?? null)) +
    (article ? await otherLanguages(article, defaultLocale) : '')
  return htmlResponse(insertBeforeForm(html, markup), response)
}
