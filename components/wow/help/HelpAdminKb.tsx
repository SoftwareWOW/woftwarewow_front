'use client'

import { useRouter } from 'next/navigation'
import { Fragment, useState, type FormEvent, type ReactNode } from 'react'

import { AdminControls } from '@/components/wow/admin/AdminControls'
import { HelpCategoryIcon } from '@/components/wow/help/HelpCategoryIcon'
import { defaultLocale, type Locale } from '@/i18n/config'
import { nativeLanguageName, slugifyLocalized, translationLocales } from '@/lib/help-kb/locale'
import type {
  HelpKbArticle,
  HelpKbArticleMeta,
  HelpKbArticleTranslation,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
  HelpKbItemTranslations,
  HelpKbTag,
} from '@/lib/help-kb/types'

type HelpAdminKbProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  tags: HelpKbTag[]
  types: HelpKbArticleType[]
  articles: HelpKbArticle[]
  translations: Array<Pick<HelpKbArticleTranslation, 'articleSlug' | 'locale' | 'title' | 'status'>>
}

type Save = (body: Record<string, unknown>, done: string) => Promise<boolean>

type ListItem = {
  slug: string
  name: string
  isActive: boolean
  description?: string
  icon?: string
  order?: number
  translations?: HelpKbItemTranslations
}

const KNOWLEDGE = '/admin/helpwell/knowledge'

const ICON_CHOICES = [
  ['book-open', 'Book'],
  ['building-2', 'Building'],
  ['rocket', 'Rocket'],
  ['layers', 'Layers'],
  ['factory', 'Factory'],
  ['receipt', 'Receipt'],
  ['briefcase', 'Briefcase'],
  ['wallet', 'Wallet'],
  ['life-buoy', 'Life ring'],
  ['headphones', 'Headphones'],
] as const

const STATUS_LABELS = { published: 'Published', draft: 'Draft', archived: 'Archived' } as const

/** Same result as the server's slug, so a new item can never silently replace an existing one. */
function toSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function text(form: FormData, name: string): string {
  return String(form.get(name) ?? '').trim()
}

function editorHref(slug: string, locale: Locale = defaultLocale): string {
  const lang = locale === defaultLocale ? '' : `&lang=${locale}`
  return `${KNOWLEDGE}/${slug.split('/').map(encodeURIComponent).join('/')}?edit=1${lang}`
}

function articleCount(count: number): string {
  return count === 1 ? '1 article' : `${count} articles`
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="kb-admin__field">
      <span className="kb-admin__label">{label}</span>
      {children}
      {hint ? <span className="kb-admin__hint">{hint}</span> : null}
    </label>
  )
}

function Choices({
  legend,
  hint,
  name,
  options,
  selected,
}: {
  legend: string
  hint: string
  name: string
  options: Array<{ value: string; label: string }>
  selected: string[]
}) {
  return (
    <fieldset className="kb-admin__choices">
      <legend className="kb-admin__label">{legend}</legend>
      <p className="kb-admin__hint">{hint}</p>
      <div className="kb-admin__choice-list">
        {options.map((option) => (
          <label key={option.value} className="kb-admin__check">
            <input type="checkbox" name={name} value={option.value} defaultChecked={selected.includes(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function ArticleSettings({
  article,
  brands,
  categories,
  tags,
  types,
  articles,
  save,
  onClose,
}: HelpAdminKbProps & { article: HelpKbArticle; save: Save; onClose: () => void }) {
  const [saving, setSaving] = useState(false)
  const others = articles.filter((item) => item.slug !== article.slug)
  // Links written another way in the article file stay as they are.
  const otherLinks = article.related.filter((slug) => !others.some((item) => item.slug === slug))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const meta: HelpKbArticleMeta = {
      slug: article.slug,
      categories: form.getAll('categories').map(String),
      divisions: form.getAll('divisions').map(String),
      tags: form.getAll('tags').map(String),
      articleType: text(form, 'articleType') || null,
      related: [...otherLinks, ...form.getAll('related').map(String)],
      featured: form.get('featured') === 'on',
      language: text(form, 'language') || 'en',
      visibility: form.get('visibility') === 'private' ? 'private' : 'public',
      seoTitle: text(form, 'seoTitle') || null,
      seoDescription: text(form, 'seoDescription') || null,
    }
    setSaving(true)
    const saved = await save(
      { action: 'upsert-article-meta', meta, path: article.path },
      `Settings saved for “${article.title}”.`,
    )
    setSaving(false)
    if (saved) onClose()
  }

  return (
    <form className="kb-admin__form" aria-label={`Settings for ${article.title}`} onSubmit={submit}>
      <Choices
        legend="Divisions"
        hint="Which WOW companies is this article about?"
        name="divisions"
        options={brands.map((brand) => ({ value: brand.id, label: brand.name }))}
        selected={article.brands}
      />
      <Choices
        legend="Categories"
        hint="Which topics should visitors find it under?"
        name="categories"
        options={categories
          .filter((item) => item.isActive || article.categories.includes(item.slug))
          .map((item) => ({ value: item.slug, label: item.name }))}
        selected={article.categories}
      />
      <Field label="Who can see it" hint="Drafts and archived articles are always hidden from visitors.">
        <select name="visibility" defaultValue={article.visibility}>
          <option value="public">Everyone</option>
          <option value="private">Hidden from visitors</option>
        </select>
      </Field>
      <details className="kb-admin__more">
        <summary>More options: tags, type, related articles, Google text</summary>
        <div className="kb-admin__form">
          <Choices
            legend="Tags"
            hint="Small labels that help visitors filter articles."
            name="tags"
            options={tags
              .filter((item) => item.isActive || article.tags.includes(item.slug))
              .map((item) => ({ value: item.slug, label: item.name }))}
            selected={article.tags}
          />
          <Field label="Article type">
            <select name="articleType" defaultValue={article.articleType ?? ''}>
              <option value="">None</option>
              {types
                .filter((item) => item.isActive || item.slug === article.articleType)
                .map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
            </select>
          </Field>
          {others.length ? (
            <Choices
              legend="Related articles"
              hint="Suggested to visitors at the end of this article. Tick none to choose them automatically."
              name="related"
              options={others.map((item) => ({ value: item.slug, label: item.title }))}
              selected={article.related}
            />
          ) : null}
          <label className="kb-admin__check">
            <input name="featured" type="checkbox" defaultChecked={article.featured} />
            Feature this article
          </label>
          <Field label="Title for Google" hint="Leave empty to use the article title.">
            <input name="seoTitle" defaultValue={article.seoTitle ?? ''} />
          </Field>
          <Field label="Description for Google" hint="Leave empty to use the article description.">
            <input name="seoDescription" defaultValue={article.seoDescription ?? ''} />
          </Field>
          <Field label="Language code" hint="For example: en for English.">
            <input name="language" defaultValue={article.language} />
          </Field>
        </div>
      </details>
      <div className="kb-admin__actions">
        <button type="submit" className="kb-admin__button kb-admin__button--primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save settings'}
        </button>
        <button type="button" className="kb-admin__button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function DeleteConfirm({
  name,
  children,
  onDelete,
  onClose,
}: {
  name: string
  children: ReactNode
  onDelete: () => Promise<boolean>
  onClose: () => void
}) {
  const [deleting, setDeleting] = useState(false)

  async function remove() {
    setDeleting(true)
    const deleted = await onDelete()
    setDeleting(false)
    if (deleted) onClose()
  }

  return (
    <div className="kb-admin__form" role="group" aria-label={`Delete ${name}`}>
      <p>{children}</p>
      <div className="kb-admin__actions">
        <button
          type="button"
          className="kb-admin__button kb-admin__button--danger"
          disabled={deleting}
          onClick={remove}>
          {deleting ? 'Deleting…' : 'Yes, delete it'}
        </button>
        <button type="button" className="kb-admin__button" autoFocus disabled={deleting} onClick={onClose}>
          Keep it
        </button>
      </div>
    </div>
  )
}

function ArticlesPanel(props: HelpAdminKbProps & { save: Save }) {
  const { articles, brands, categories, translations } = props
  const [open, setOpen] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)
  const brandNames = new Map(brands.map((item) => [item.id, item.name]))
  const categoryNames = new Map(categories.map((item) => [item.slug, item.name]))

  return (
    <section aria-labelledby="kb-articles">
      <div className="kb-admin__head">
        <div>
          <h2 id="kb-articles">Articles</h2>
          <p>The pages visitors read in your Help Center.</p>
        </div>
        <a className="kb-admin__button kb-admin__button--primary" href={`${KNOWLEDGE}/new`}>
          + New article
        </a>
      </div>
      {articles.length === 0 ? <p className="kb-admin__empty">No articles yet. Write your first one.</p> : null}
      <ul className="kb-admin__list">
        {articles.map((article) => {
          const hidden = article.status === 'published' && article.visibility === 'private'
          return (
            <li key={article.slug} className="kb-admin__item">
              <div className="kb-admin__row">
                <div className="kb-admin__main">
                  <h3>
                    {article.title}
                    <span className="kb-admin__badge" data-tone={hidden ? 'hidden' : article.status}>
                      {hidden ? 'Hidden from visitors' : STATUS_LABELS[article.status]}
                    </span>
                  </h3>
                  <p>
                    <b>Divisions:</b> {article.brands.map((id) => brandNames.get(id) ?? id).join(', ') || 'None'}
                  </p>
                  <p>
                    <b>Categories:</b>{' '}
                    {article.categories.map((slug) => categoryNames.get(slug) ?? slug).join(', ') || 'None'}
                  </p>
                  {translationLocales.map((locale) => {
                    const translation = translations.find(
                      (item) => item.articleSlug === article.slug && item.locale === locale,
                    )
                    const language = nativeLanguageName(locale)
                    return (
                      <p key={locale}>
                        <b>{language}:</b> {translation ? STATUS_LABELS[translation.status] : 'Not written yet'} ·{' '}
                        <a
                          className="kb-admin__back"
                          href={editorHref(article.slug, locale)}
                          aria-label={`${translation ? 'Edit' : 'Add'} ${language}: ${article.title}`}>
                          {translation ? `Edit ${language}` : `Add ${language}`}
                        </a>
                      </p>
                    )
                  })}
                </div>
                <div className="kb-admin__actions">
                  <a
                    className="kb-admin__button"
                    href={editorHref(article.slug)}
                    aria-label={`Edit article: ${article.title}`}>
                    Edit article
                  </a>
                  <button
                    type="button"
                    className="kb-admin__button"
                    aria-expanded={open === article.slug}
                    aria-label={`Settings: ${article.title}`}
                    onClick={() => {
                      setConfirming(null)
                      setOpen(open === article.slug ? null : article.slug)
                    }}>
                    Settings
                  </button>
                  <button
                    type="button"
                    className="kb-admin__button"
                    aria-expanded={confirming === article.slug}
                    aria-label={`Delete: ${article.title}`}
                    onClick={() => {
                      setOpen(null)
                      setConfirming(confirming === article.slug ? null : article.slug)
                    }}>
                    Delete
                  </button>
                </div>
              </div>
              {open === article.slug ? (
                <ArticleSettings {...props} article={article} onClose={() => setOpen(null)} />
              ) : null}
              {confirming === article.slug ? (
                <DeleteConfirm
                  name={article.title}
                  onDelete={() =>
                    props.save({ action: 'delete-article', slug: article.slug }, `“${article.title}” was deleted.`)
                  }
                  onClose={() => setConfirming(null)}>
                  Delete “{article.title}”? It disappears from your Help Center and you can’t undo this here. Every
                  language version is deleted with it, and so are its images, unless another article uses them. To only
                  hide it, choose Settings and set “Who can see it” to Hidden from visitors.
                </DeleteConfirm>
              ) : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function ItemForm({
  item,
  items,
  noun,
  withDescription,
  withIcon,
  withOrder,
  onSave,
  onClose,
}: {
  item: ListItem | null
  items: ListItem[]
  noun: string
  withDescription: boolean
  withIcon: boolean
  withOrder: boolean
  onSave: (item: ListItem) => Promise<boolean>
  onClose: () => void
}) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const nextOrder = Math.max(0, ...items.map((entry) => entry.order ?? 0)) + 1
  const iconKnown = !item?.icon || ICON_CHOICES.some(([value]) => value === item.icon)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = text(form, 'name')
    const slug = item?.slug ?? toSlug(name)
    if (!name) return setError(`Give the ${noun} a name.`)
    if (!slug) return setError('Use at least one English letter or number in the name.')
    if (!item && items.some((entry) => entry.slug === slug)) {
      return setError(`There is already a ${noun} with this name. Edit that one, or choose another name.`)
    }
    setError('')
    setSaving(true)
    const saved = await onSave({
      slug,
      name,
      isActive: form.get('isActive') === 'on',
      description: text(form, 'description'),
      icon: text(form, 'icon') || 'book-open',
      order: Number(form.get('order')) || 0,
      translations: Object.fromEntries([
        // The English name is the item itself; only its address is kept here.
        [defaultLocale, { name: '', description: '', slug: slugifyLocalized(text(form, `slug:${defaultLocale}`)) }],
        ...translationLocales.map((locale) => [
          locale,
          {
            name: text(form, `name:${locale}`),
            description: text(form, `description:${locale}`),
            slug: slugifyLocalized(text(form, `slug:${locale}`)),
          },
        ]),
      ]),
    })
    setSaving(false)
    if (saved) onClose()
  }

  return (
    <form className="kb-admin__form" aria-label={item ? `Edit ${item.name}` : `New ${noun}`} onSubmit={submit}>
      <Field label={`Name (${nativeLanguageName(defaultLocale)})`}>
        <input name="name" defaultValue={item?.name ?? ''} required autoFocus />
      </Field>
      {withDescription ? (
        <Field label={`Description (${nativeLanguageName(defaultLocale)})`} hint="One short line about it.">
          <input name="description" defaultValue={item?.description ?? ''} />
        </Field>
      ) : null}
      <Field
        label={`Address (${nativeLanguageName(defaultLocale)})`}
        hint="The word used in links. Leave it empty to make it from the name.">
        <input
          name={`slug:${defaultLocale}`}
          defaultValue={item?.translations?.[defaultLocale]?.slug || item?.slug || ''}
        />
      </Field>
      {translationLocales.map((locale) => {
        const own = item?.translations?.[locale]
        const language = nativeLanguageName(locale)
        return (
          <Fragment key={locale}>
            <Field label={`Name (${language})`} hint="Leave empty to show the English name.">
              <input name={`name:${locale}`} lang={locale} defaultValue={own?.name ?? ''} />
            </Field>
            {withDescription ? (
              <Field label={`Description (${language})`}>
                <input name={`description:${locale}`} lang={locale} defaultValue={own?.description ?? ''} />
              </Field>
            ) : null}
            <Field label={`Address (${language})`} hint="Leave it empty to make it from the name.">
              <input name={`slug:${locale}`} defaultValue={own?.slug ?? ''} />
            </Field>
          </Fragment>
        )
      })}
      {withIcon ? (
        <Field label="Icon">
          <select name="icon" defaultValue={item?.icon || 'book-open'}>
            {iconKnown ? null : <option value={item?.icon}>Current icon</option>}
            {ICON_CHOICES.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
      ) : null}
      {withOrder ? (
        <Field label="Position in the list" hint="1 is shown first.">
          <input name="order" type="number" defaultValue={item?.order ?? nextOrder} />
        </Field>
      ) : null}
      <label className="kb-admin__check">
        <input name="isActive" type="checkbox" defaultChecked={item?.isActive ?? true} />
        In use (untick to switch it off without deleting it)
      </label>
      {error ? (
        <p className="kb-admin__error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="kb-admin__actions">
        <button type="submit" className="kb-admin__button kb-admin__button--primary" disabled={saving}>
          {saving ? 'Saving…' : `Save ${noun}`}
        </button>
        <button type="button" className="kb-admin__button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function ItemsPanel({
  title,
  about,
  noun,
  items,
  count,
  withDescription = false,
  withIcon = false,
  withOrder = false,
  onSave,
  onDelete,
}: {
  title: string
  about: string
  noun: string
  items: ListItem[]
  count: (slug: string) => number
  withDescription?: boolean
  withIcon?: boolean
  withOrder?: boolean
  onSave: (item: ListItem) => Promise<boolean>
  onDelete: (item: ListItem) => Promise<boolean>
}) {
  /** '' is the form for a new item. */
  const [open, setOpen] = useState<string | null>(null)
  const [confirming, setConfirming] = useState<string | null>(null)
  const form = (item: ListItem | null) => (
    <ItemForm
      item={item}
      items={items}
      noun={noun}
      withDescription={withDescription}
      withIcon={withIcon}
      withOrder={withOrder}
      onSave={onSave}
      onClose={() => setOpen(null)}
    />
  )

  return (
    <section aria-labelledby="kb-items">
      <div className="kb-admin__head">
        <div>
          <h2 id="kb-items">{title}</h2>
          <p>{about}</p>
        </div>
        <button
          type="button"
          className="kb-admin__button kb-admin__button--primary"
          aria-expanded={open === ''}
          onClick={() => {
            setConfirming(null)
            setOpen(open === '' ? null : '')
          }}>
          + New {noun}
        </button>
      </div>
      {open === '' ? <div className="kb-admin__item kb-admin__item--new">{form(null)}</div> : null}
      {items.length === 0 ? <p className="kb-admin__empty">Nothing here yet.</p> : null}
      <ul className="kb-admin__list">
        {items.map((item) => (
          <li key={item.slug} className="kb-admin__item">
            <div className="kb-admin__row">
              {withIcon ? <HelpCategoryIcon name={item.icon ?? ''} className="kb-admin__icon" /> : null}
              <div className="kb-admin__main">
                <h3>
                  {item.name}
                  {item.isActive ? null : (
                    <span className="kb-admin__badge" data-tone="hidden">
                      Switched off
                    </span>
                  )}
                </h3>
                {item.description ? <p>{item.description}</p> : null}
                {translationLocales.map((locale) => (
                  <p key={locale}>
                    <b>{nativeLanguageName(locale)}:</b> {item.translations?.[locale]?.name || 'Not written yet'}
                  </p>
                ))}
                <p>{articleCount(count(item.slug))}</p>
              </div>
              <div className="kb-admin__actions">
                <button
                  type="button"
                  className="kb-admin__button"
                  aria-expanded={open === item.slug}
                  aria-label={`Edit ${noun}: ${item.name}`}
                  onClick={() => {
                    setConfirming(null)
                    setOpen(open === item.slug ? null : item.slug)
                  }}>
                  Edit
                </button>
                <button
                  type="button"
                  className="kb-admin__button"
                  aria-expanded={confirming === item.slug}
                  aria-label={`Delete ${noun}: ${item.name}`}
                  onClick={() => {
                    setOpen(null)
                    setConfirming(confirming === item.slug ? null : item.slug)
                  }}>
                  Delete
                </button>
              </div>
            </div>
            {open === item.slug ? form(item) : null}
            {confirming === item.slug ? (
              <DeleteConfirm name={item.name} onDelete={() => onDelete(item)} onClose={() => setConfirming(null)}>
                Delete the {noun} “{item.name}”?{' '}
                {count(item.slug)
                  ? `It is removed from ${articleCount(count(item.slug))}. The articles themselves stay.`
                  : 'No article uses it.'}{' '}
                To keep it but stop using it, choose Edit and untick “In use”.
              </DeleteConfirm>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

const TABS = [
  ['articles', 'Articles'],
  ['categories', 'Categories'],
  ['tags', 'Tags'],
  ['types', 'Article types'],
] as const

export function HelpAdminKb(props: HelpAdminKbProps) {
  const { categories, tags, types, articles } = props
  const router = useRouter()
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('articles')
  const [notice, setNotice] = useState<{ text: string; failed: boolean } | null>(null)
  const totals = { articles, categories, tags, types }

  const save: Save = async (body, done) => {
    setNotice(null)
    try {
      const response = await fetch('/api/help/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(body),
      })
      const payload = (await response.json().catch(() => ({}))) as {
        error?: string
        searchUpdated?: boolean
        imagesNotDeleted?: number
      }
      if (!response.ok) throw new Error(payload.error)
      const later = payload.searchUpdated === false ? ' Search may still show it until the site restarts.' : ''
      const images = payload.imagesNotDeleted
        ? ` ${payload.imagesNotDeleted} of its images could not be deleted from the media server.`
        : ''
      setNotice({ text: done + later + images, failed: false })
      router.refresh()
      return true
    } catch (error) {
      const reason = error instanceof Error ? error.message : ''
      setNotice({ text: `That did not work. ${reason || 'Please try again.'}`, failed: true })
      // Show what is really stored now, whatever went wrong.
      router.refresh()
      return false
    }
  }

  return (
    <main className="kb-admin">
      <div className="kb-admin__top">
        <a className="kb-admin__back" href="/admin/helpwell">
          ← Back to HelpWell dashboard
        </a>
        <AdminControls signOut="help" />
      </div>
      <h1>Help Center articles</h1>
      <p>Write articles and choose where visitors find them.</p>

      <nav className="kb-admin__tabs" aria-label="Help Center sections">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-current={tab === id ? 'page' : undefined}
            onClick={() => {
              setTab(id)
              setNotice(null)
            }}>
            {label} <span>{totals[id].length}</span>
          </button>
        ))}
      </nav>

      <div aria-live="polite">
        {notice ? (
          <p className="kb-admin__notice" data-failed={notice.failed || undefined}>
            {notice.text}
          </p>
        ) : null}
      </div>

      {tab === 'articles' ? <ArticlesPanel {...props} save={save} /> : null}
      {tab === 'categories' ? (
        <ItemsPanel
          key="categories"
          title="Categories"
          about="The topics visitors browse, such as “Getting Started”. An article can be in several."
          noun="category"
          items={categories}
          count={(slug) => articles.filter((article) => article.categories.includes(slug)).length}
          withDescription
          withIcon
          withOrder
          onSave={(category) => save({ action: 'upsert-category', category }, `Category “${category.name}” saved.`)}
          onDelete={({ slug, name }) => save({ action: 'delete-category', slug }, `Category “${name}” was deleted.`)}
        />
      ) : null}
      {tab === 'tags' ? (
        <ItemsPanel
          key="tags"
          title="Tags"
          about="Small labels that help visitors filter articles, such as “FAQ”."
          noun="tag"
          items={tags}
          count={(slug) => articles.filter((article) => article.tags.includes(slug)).length}
          onSave={({ slug, name, isActive, translations }) =>
            save({ action: 'upsert-tag', tag: { slug, name, isActive, translations } }, `Tag “${name}” saved.`)
          }
          onDelete={({ slug, name }) => save({ action: 'delete-tag', slug }, `Tag “${name}” was deleted.`)}
        />
      ) : null}
      {tab === 'types' ? (
        <ItemsPanel
          key="types"
          title="Article types"
          about="What kind of article it is, such as “How-to Guide”. Each article has one."
          noun="article type"
          items={types}
          count={(slug) => articles.filter((article) => article.articleType === slug).length}
          withDescription
          withOrder
          onSave={({ slug, name, description, order, isActive, translations }) =>
            save(
              { action: 'upsert-type', articleType: { slug, name, description, order, isActive, translations } },
              `Article type “${name}” saved.`,
            )
          }
          onDelete={({ slug, name }) => save({ action: 'delete-type', slug }, `Article type “${name}” was deleted.`)}
        />
      ) : null}
    </main>
  )
}
