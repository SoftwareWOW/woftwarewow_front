import { loadHelpKbArticles } from '@/lib/help-kb/articles'
import { listHelpDivisions, normalizeHelpDivisionId } from '@/lib/help-kb/divisions'
import { listHelpKbCategories, upsertHelpKbArticleMeta } from '@/lib/help-kb/store'
import { syncHelpArticleFrontmatter } from '@/lib/help-kb/sync-frontmatter'
import type { HelpKbArticle, HelpKbArticleMeta } from '@/lib/help-kb/types'

/** Present in the form only when the fields were shown, so other posts never clear a selection. */
const MARKER = 'wowArticleFields'
const FAILED = 'fields_failed'
export const KNOWLEDGE_PATH = '/admin/helpwell/knowledge/'
/** The Details card's Save / Refresh preview / Cancel row in HelpWell's editor. */
export const EDITOR_BUTTON_ROW = '<div style="display:flex;gap:8px;flex-wrap:wrap">'

type Selection = { divisions: string[]; categories: string[] }

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function articleSlug(url: URL): string | null {
  if (!url.pathname.startsWith(KNOWLEDGE_PATH)) return null
  const slug = decodeURIComponent(url.pathname.slice(KNOWLEDGE_PATH.length)).replace(/\/+$/, '')
  return slug && slug !== 'new' ? slug : null
}

async function findArticle(slug: string): Promise<HelpKbArticle | null> {
  const articles = await loadHelpKbArticles({ includeDrafts: true, includePrivate: true })
  return articles.find((article) => article.slug === slug) ?? null
}

function checkboxes(
  label: string,
  hint: string,
  name: string,
  options: Array<{ value: string; label: string }>,
  selected: string[],
): string {
  const boxes = options
    .map(
      (option) =>
        `<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" name="${name}" value="${escapeHtml(option.value)}"${selected.includes(option.value) ? ' checked' : ''}><span>${escapeHtml(option.label)}</span></label>`,
    )
    .join('')
  return `<div class="db-field" role="group" aria-label="${label}"><span class="db-field__label">${label}</span><div style="display:flex;flex-wrap:wrap;gap:8px 14px">${boxes}</div><span class="db-field__hint">${hint}</span></div>`
}

async function fieldsMarkup(
  selection: Selection,
  isNew: boolean,
  failed: boolean,
): Promise<string> {
  const categories = (await listHelpKbCategories({ includeInactive: true })).filter(
    (category) => category.isActive || selection.categories.includes(category.slug),
  )
  return [
    `<input type="hidden" name="${MARKER}" value="1">`,
    failed
      ? '<p role="alert">The article was saved, but its divisions and categories were not. Check them and save again.</p>'
      : '',
    checkboxes(
      'Divisions',
      'Tick every division this article belongs to.',
      'divisions',
      listHelpDivisions().map((division) => ({ value: division.id, label: division.name })),
      selection.divisions,
    ),
    checkboxes(
      'Categories',
      isNew
        ? 'Tick one or more. If you tick none, the category is chosen from the collection.'
        : 'Tick one or more. If you tick none, the current categories stay.',
      'categories',
      categories.map((category) => ({ value: category.slug, label: category.name })),
      selection.categories,
    ),
  ].join('')
}

async function withFields(
  request: Request,
  response: Response,
  submitted: Selection | null,
): Promise<Response> {
  if (!(response.headers.get('content-type') ?? '').includes('text/html')) return response
  const html = await response.text()
  const headers = new Headers(response.headers)
  headers.delete('content-length')
  const reply = (body: string) =>
    new Response(body, { status: response.status, statusText: response.statusText, headers })

  const form = /<form\b[^>]*\bid="db-editor"[^>]*>/.exec(html)
  if (!form) return reply(html)

  const url = new URL(request.url)
  const slug = articleSlug(url)
  const article = !submitted && slug ? await findArticle(slug) : null
  const selection = submitted ?? {
    divisions: article?.brands ?? ['superagency'],
    categories: article?.categories ?? [],
  }
  const markup = await fieldsMarkup(selection, !slug, url.searchParams.has(FAILED))
  const formStart = form.index + form[0].length
  const buttons = html.indexOf(EDITOR_BUTTON_ROW, formStart)
  const at = buttons === -1 ? formStart : buttons
  return reply(html.slice(0, at) + markup + html.slice(at))
}

async function saveSelection(slug: string, selection: Selection): Promise<void> {
  const article = await findArticle(slug)
  if (!article) throw new Error(`Saved article not found: ${slug}`)
  const meta: HelpKbArticleMeta = {
    slug: article.slug,
    categories: selection.categories.length ? selection.categories : article.categories,
    divisions: selection.divisions.length ? selection.divisions : ['superagency'],
    tags: article.tags,
    articleType: article.articleType,
    related: article.related,
    featured: article.featured,
    language: article.language,
    visibility: article.visibility,
    seoTitle: article.seoTitle,
    seoDescription: article.seoDescription,
  }
  await upsertHelpKbArticleMeta(meta)
  await syncHelpArticleFrontmatter(article.path, meta)
}

/** Adds Divisions and Categories to HelpWell's article editor and saves them with the article. */
export async function withArticleEditorFields(
  request: Request,
  dashboard: (request: Request) => Promise<Response>,
): Promise<Response> {
  if (!new URL(request.url).pathname.startsWith(KNOWLEDGE_PATH)) return dashboard(request)

  let submitted: Selection | null = null
  const type = request.headers.get('content-type') ?? ''
  if (request.method === 'POST' && /form-urlencoded|multipart\/form-data/i.test(type)) {
    const form = await request.clone().formData().catch(() => null)
    if (form?.has(MARKER)) {
      submitted = {
        divisions: form
          .getAll('divisions')
          .map((value) => normalizeHelpDivisionId(String(value)))
          .filter((value): value is string => Boolean(value)),
        categories: form.getAll('categories').map(String),
      }
    }
  }

  const response = await dashboard(request)
  const location = response.headers.get('location')
  if (!location) return withFields(request, response, submitted)
  if (!submitted) return response

  // HelpWell redirects to the article with ?saved= only after the article itself is stored.
  const target = new URL(location, request.url)
  const slug = articleSlug(target)
  if (!slug || !target.searchParams.has('saved')) return response
  try {
    await saveSelection(slug, submitted)
    return response
  } catch (error) {
    console.error('[helpwell] Could not save article divisions and categories.', error)
    const headers = new Headers(response.headers)
    headers.set('location', `${target.pathname}?edit=1&${FAILED}=1`)
    return new Response(null, { status: response.status, headers })
  }
}
