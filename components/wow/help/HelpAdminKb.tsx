'use client'

import { useMemo, useState } from 'react'

import type {
  HelpKbArticle,
  HelpKbArticleMeta,
  HelpKbArticleType,
  HelpKbBrand,
  HelpKbCategory,
  HelpKbTag,
} from '@/lib/help-kb/types'

type HelpAdminKbProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  tags: HelpKbTag[]
  types: HelpKbArticleType[]
  articles: HelpKbArticle[]
}

async function postAdmin(body: Record<string, unknown>) {
  const response = await fetch('/api/help/admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as { error?: string }
    throw new Error(payload.error || 'Save failed')
  }
}

export function HelpAdminKb({ brands, categories, tags, types, articles }: HelpAdminKbProps) {
  const [message, setMessage] = useState('')
  const [selectedSlug, setSelectedSlug] = useState(articles[0]?.slug ?? '')
  const selected = useMemo(
    () => articles.find((article) => article.slug === selectedSlug) ?? articles[0] ?? null,
    [articles, selectedSlug],
  )

  async function saveCategory(form: FormData) {
    await postAdmin({
      action: 'upsert-category',
      category: {
        slug: String(form.get('slug') ?? ''),
        name: String(form.get('name') ?? ''),
        description: String(form.get('description') ?? ''),
        icon: String(form.get('icon') ?? 'book-open'),
        order: Number(form.get('order') ?? 0),
        isActive: form.get('isActive') === 'on',
      },
    })
    setMessage('Category saved.')
    window.location.reload()
  }

  async function saveTag(form: FormData) {
    await postAdmin({
      action: 'upsert-tag',
      tag: {
        slug: String(form.get('slug') ?? ''),
        name: String(form.get('name') ?? ''),
        isActive: form.get('isActive') === 'on',
      },
    })
    setMessage('Tag saved.')
    window.location.reload()
  }

  async function saveType(form: FormData) {
    await postAdmin({
      action: 'upsert-type',
      articleType: {
        slug: String(form.get('slug') ?? ''),
        name: String(form.get('name') ?? ''),
        order: Number(form.get('order') ?? 0),
        isActive: form.get('isActive') === 'on',
      },
    })
    setMessage('Article type saved.')
    window.location.reload()
  }

  async function saveArticle(form: FormData) {
    if (!selected) return
    const meta: HelpKbArticleMeta = {
      slug: selected.slug,
      categories: form.getAll('categories').map(String),
      divisions: form.getAll('divisions').map(String),
      tags: form.getAll('tags').map(String),
      articleType: String(form.get('articleType') ?? '') || null,
      related: String(form.get('related') ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      featured: form.get('featured') === 'on',
      language: String(form.get('language') ?? 'en'),
      visibility: form.get('visibility') === 'private' ? 'private' : 'public',
      seoTitle: String(form.get('seoTitle') ?? '') || null,
      seoDescription: String(form.get('seoDescription') ?? '') || null,
    }
    await postAdmin({ action: 'upsert-article-meta', meta, path: selected.path })
    setMessage('Article metadata saved.')
  }

  return (
    <main className="help-kb help-kb-admin">
      <p>
        <a href="/admin/helpwell">Back to HelpWell dashboard</a>
      </p>
      <h1>Help Center metadata</h1>
      <p>Manage categories, tags, article types, and article relationships in the HelpWell database.</p>
      {message ? <p role="status">{message}</p> : null}

      <section>
        <h2>Categories</h2>
        <ul>
          {categories.map((category) => (
            <li key={category.slug}>
              {category.order}. {category.name} ({category.slug})
              {category.isActive ? '' : ' — inactive'}
            </li>
          ))}
        </ul>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void saveCategory(new FormData(event.currentTarget)).catch((error: unknown) =>
              setMessage(error instanceof Error ? error.message : 'Save failed'),
            )
          }}
        >
          <input name="name" placeholder="Name" required />
          <input name="slug" placeholder="Slug" />
          <input name="description" placeholder="Description" />
          <input name="icon" placeholder="Icon" defaultValue="book-open" />
          <input name="order" type="number" placeholder="Order" defaultValue={categories.length + 1} />
          <label>
            <input name="isActive" type="checkbox" defaultChecked /> Active
          </label>
          <button type="submit">Save category</button>
        </form>
      </section>

      <section>
        <h2>Tags</h2>
        <ul>
          {tags.map((tag) => (
            <li key={tag.slug}>
              {tag.name} ({tag.slug}){tag.isActive ? '' : ' — inactive'}
            </li>
          ))}
        </ul>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void saveTag(new FormData(event.currentTarget)).catch((error: unknown) =>
              setMessage(error instanceof Error ? error.message : 'Save failed'),
            )
          }}
        >
          <input name="name" placeholder="Name" required />
          <input name="slug" placeholder="Slug" />
          <label>
            <input name="isActive" type="checkbox" defaultChecked /> Active
          </label>
          <button type="submit">Save tag</button>
        </form>
      </section>

      <section>
        <h2>Article types</h2>
        <ul>
          {types.map((type) => (
            <li key={type.slug}>
              {type.order}. {type.name} ({type.slug}){type.isActive ? '' : ' — inactive'}
            </li>
          ))}
        </ul>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            void saveType(new FormData(event.currentTarget)).catch((error: unknown) =>
              setMessage(error instanceof Error ? error.message : 'Save failed'),
            )
          }}
        >
          <input name="name" placeholder="Name" required />
          <input name="slug" placeholder="Slug" />
          <input name="order" type="number" defaultValue={types.length + 1} />
          <label>
            <input name="isActive" type="checkbox" defaultChecked /> Active
          </label>
          <button type="submit">Save article type</button>
        </form>
      </section>

      <section>
        <h2>Article metadata</h2>
        <label>
          Article
          <select value={selected?.slug ?? ''} onChange={(event) => setSelectedSlug(event.target.value)}>
            {articles.map((article) => (
              <option key={article.slug} value={article.slug}>
                {article.title} ({article.status})
              </option>
            ))}
          </select>
        </label>
        {selected ? (
          <form
            key={selected.slug}
            onSubmit={(event) => {
              event.preventDefault()
              void saveArticle(new FormData(event.currentTarget)).catch((error: unknown) =>
                setMessage(error instanceof Error ? error.message : 'Save failed'),
              )
            }}
          >
            <fieldset>
              <legend>Divisions</legend>
              {brands.map((brand) => (
                <label key={brand.id}>
                  <input
                    type="checkbox"
                    name="divisions"
                    value={brand.id}
                    defaultChecked={selected.brands.includes(brand.id)}
                  />
                  {brand.name}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Categories</legend>
              {categories.map((category) => (
                <label key={category.slug}>
                  <input
                    type="checkbox"
                    name="categories"
                    value={category.slug}
                    defaultChecked={selected.categories.includes(category.slug)}
                  />
                  {category.name}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Tags</legend>
              {tags.map((tag) => (
                <label key={tag.slug}>
                  <input
                    type="checkbox"
                    name="tags"
                    value={tag.slug}
                    defaultChecked={selected.tags.includes(tag.slug)}
                  />
                  {tag.name}
                </label>
              ))}
            </fieldset>
            <label>
              Article type
              <select name="articleType" defaultValue={selected.articleType ?? ''}>
                <option value="">None</option>
                {types.map((type) => (
                  <option key={type.slug} value={type.slug}>
                    {type.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Related article slugs
              <input name="related" defaultValue={selected.related.join(', ')} />
            </label>
            <label>
              Language
              <input name="language" defaultValue={selected.language} />
            </label>
            <label>
              Visibility
              <select name="visibility" defaultValue={selected.visibility}>
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
            </label>
            <label>
              SEO title
              <input name="seoTitle" defaultValue={selected.seoTitle ?? ''} />
            </label>
            <label>
              SEO description
              <input name="seoDescription" defaultValue={selected.seoDescription ?? ''} />
            </label>
            <label>
              <input name="featured" type="checkbox" defaultChecked={selected.featured} /> Featured
            </label>
            <p>Publication status is managed in the HelpWell article editor: {selected.status}.</p>
            <button type="submit">Save article metadata</button>
          </form>
        ) : (
          <p>No articles found.</p>
        )}
      </section>
    </main>
  )
}
