'use client'

import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'
import { fillCopy } from '@/lib/help-kb/locale'
import { addressHelpKbQuery } from '@/lib/help-kb/query-address'
import { helpKbSearchHref } from '@/lib/help-kb/urls'
import type { HelpKbArticleType, HelpKbBrand, HelpKbCategory, HelpKbQuery, HelpKbTag } from '@/lib/help-kb/types'

type HelpSearchFiltersProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  tags: HelpKbTag[]
  query: HelpKbQuery
  locale: Locale
  copy: HelpCenterCopy
}

type FilterOption = {
  id: string
  name: string
  logoLight?: string
  logoDark?: string
}

type DraftFilters = {
  brands: string[]
  categories: string[]
  type: string
  sort: HelpKbQuery['sort']
}

function draftFromQuery(query: HelpKbQuery): DraftFilters {
  return {
    brands: query.brands,
    categories: query.categories,
    type: query.type ?? '',
    sort: query.sort,
  }
}

function sameList(a: string[], b: string[]) {
  return a.length === b.length && a.every((item, index) => item === b[index])
}

function wheelPixels(event: WheelEvent) {
  if (event.deltaMode === 1) return event.deltaY * 16
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight
  return event.deltaY
}

function useDropdownScrollLock(open: boolean) {
  useEffect(() => {
    if (!open) return

    const html = document.documentElement
    const body = document.body
    const lockedY = window.scrollY
    const previousHtmlOverflow = html.style.overflow
    const previousBodyOverflow = body.style.overflow
    const previousHtmlOverscroll = html.style.overscrollBehavior
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    html.style.overscrollBehavior = 'none'

    const openMenu = () => {
      const menu = document.querySelector('.help-kb-filter__menu')
      return menu instanceof HTMLElement ? menu : null
    }

    const menuFromEvent = (target: EventTarget | null) =>
      target instanceof Element ? target.closest('.help-kb-filter__menu') : null

    const keepPageLocked = () => {
      if (window.scrollY !== lockedY) window.scrollTo(0, lockedY)
    }

    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      keepPageLocked()
      const menu = openMenu()
      if (!menu) return
      const maxScroll = Math.max(0, menu.scrollHeight - menu.clientHeight)
      menu.scrollTop = Math.min(maxScroll, Math.max(0, menu.scrollTop + wheelPixels(event)))
    }

    const onTouchMove = (event: TouchEvent) => {
      if (!menuFromEvent(event.target)) event.preventDefault()
    }

    document.addEventListener('wheel', onWheel, { passive: false })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('scroll', keepPageLocked, { passive: true })
    return () => {
      html.style.overflow = previousHtmlOverflow
      body.style.overflow = previousBodyOverflow
      html.style.overscrollBehavior = previousHtmlOverscroll
      document.removeEventListener('wheel', onWheel)
      document.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', keepPageLocked)
      window.scrollTo(0, lockedY)
    }
  }, [open])
}

function MultiSelect({
  label,
  allLabel,
  selectedLabel,
  options,
  selected,
  onToggle,
}: {
  label: string
  allLabel: string
  selectedLabel: (count: number) => string
  options: FilterOption[]
  selected: string[]
  onToggle: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const triggerLabel = selected.length ? selectedLabel(selected.length) : allLabel

  useDropdownScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="help-kb-filter" ref={rootRef}>
      <span className="help-kb-filter__label">{label}</span>
      <button
        type="button"
        className={`help-kb-filter__trigger${open ? ' is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{triggerLabel}</span>
        <ChevronDown aria-hidden className="help-kb-filter__chevron" />
      </button>
      {open ? (
        <ul id={listId} className="help-kb-filter__menu" role="listbox" aria-multiselectable="true">
          {options.map((option) => {
            const active = selected.includes(option.id)
            return (
              <li key={option.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={`help-kb-filter__option${active ? ' is-active' : ''}${option.logoLight ? ' has-logo' : ''}`}
                  onClick={() => onToggle(option.id)}
                >
                  {option.logoLight && option.logoDark ? (
                    <>
                      <img
                        className="help-kb-filter__logo help-kb-filter__logo--light"
                        src={option.logoLight}
                        alt=""
                      />
                      <img
                        className="help-kb-filter__logo help-kb-filter__logo--dark"
                        src={option.logoDark}
                        alt=""
                      />
                      <span className="sr-only">{option.name}</span>
                    </>
                  ) : (
                    option.name
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

function SingleSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: FilterOption[]
  onChange: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const current = options.find((option) => option.id === value) ?? options[0]

  useDropdownScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="help-kb-filter" ref={rootRef}>
      <span className="help-kb-filter__label">{label}</span>
      <button
        type="button"
        className={`help-kb-filter__trigger${open ? ' is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <span>{current?.name}</span>
        <ChevronDown aria-hidden className="help-kb-filter__chevron" />
      </button>
      {open ? (
        <ul id={listId} className="help-kb-filter__menu" role="listbox">
          {options.map((option) => (
            <li key={option.id || 'all'} role="option" aria-selected={option.id === value}>
              <button
                type="button"
                className={`help-kb-filter__option${option.id === value ? ' is-active' : ''}`}
                onClick={() => {
                  onChange(option.id)
                  setOpen(false)
                }}
              >
                {option.name}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export function HelpSearchFilters({ brands, categories, types, tags, query, locale, copy }: HelpSearchFiltersProps) {
  const [draft, setDraft] = useState<DraftFilters>(() => draftFromQuery(query))
  const href = (next: HelpKbQuery) => helpKbSearchHref(addressHelpKbQuery(next, { categories, types, tags }), locale)
  const go = (next: HelpKbQuery) => window.location.assign(href(next))

  useEffect(() => {
    setDraft(draftFromQuery(query))
  }, [query])

  const chips = [
    ...draft.brands.map((id) => ({
      key: `division:${id}`,
      label: brands.find((brand) => brand.id === id)?.name ?? id,
      clear: () => {
        const nextBrands = draft.brands.filter((item) => item !== id)
        setDraft((current) => ({ ...current, brands: nextBrands }))
        if (query.brands.includes(id)) go({ ...query, brands: query.brands.filter((item) => item !== id) })
      },
    })),
    ...draft.categories.map((slug) => ({
      key: `category:${slug}`,
      label: categories.find((category) => category.slug === slug)?.name ?? slug,
      clear: () => {
        const nextCategories = draft.categories.filter((item) => item !== slug)
        setDraft((current) => ({ ...current, categories: nextCategories }))
        if (query.categories.includes(slug)) {
          go({ ...query, categories: query.categories.filter((item) => item !== slug) })
        }
      },
    })),
    ...(draft.type
      ? [
          {
            key: `type:${draft.type}`,
            label: types.find((type) => type.slug === draft.type)?.name ?? draft.type,
            clear: () => {
              setDraft((current) => ({ ...current, type: '' }))
              if (query.type) go({ ...query, type: null })
            },
          },
        ]
      : []),
  ]

  const unchanged =
    sameList(draft.brands, query.brands) &&
    sameList(draft.categories, query.categories) &&
    draft.type === (query.type ?? '') &&
    draft.sort === query.sort

  const resetHref = href({
    q: query.q,
    brands: [],
    categories: [],
    type: null,
    tag: query.tag,
    sort: 'relevance',
  })

  return (
    <section className="help-kb-filters" aria-labelledby="help-kb-filters-title">
      <div className="help-kb-filters__head">
        <h2 id="help-kb-filters-title">
          <SlidersHorizontal aria-hidden className="help-kb-filters__icon" />
          {copy.filterArticles}
        </h2>
        <a className="help-kb-clear" href={resetHref}>
          {copy.resetFilters}
        </a>
      </div>

      <div className="help-kb-filters__grid">
        <MultiSelect
          label={copy.division}
          allLabel={copy.allDivisions}
          selectedLabel={(count) =>
            fillCopy(count === 1 ? copy.divisionsSelectedOne : copy.divisionsSelectedOther, { count })
          }
          options={brands.map((brand) => ({
            id: brand.id,
            name: brand.name,
            logoLight: brand.logoLight,
            logoDark: brand.logoDark,
          }))}
          selected={draft.brands}
          onToggle={(id) =>
            setDraft((current) => ({
              ...current,
              brands: current.brands.includes(id)
                ? current.brands.filter((item) => item !== id)
                : [...current.brands, id],
            }))
          }
        />
        <MultiSelect
          label={copy.category}
          allLabel={copy.allCategories}
          selectedLabel={(count) =>
            fillCopy(count === 1 ? copy.categoriesSelectedOne : copy.categoriesSelectedOther, { count })
          }
          options={categories.map((category) => ({ id: category.slug, name: category.name }))}
          selected={draft.categories}
          onToggle={(slug) =>
            setDraft((current) => ({
              ...current,
              categories: current.categories.includes(slug)
                ? current.categories.filter((item) => item !== slug)
                : [...current.categories, slug],
            }))
          }
        />
        <SingleSelect
          label={copy.articleType}
          value={draft.type}
          options={[
            { id: '', name: copy.allArticleTypes },
            ...types.map((type) => ({ id: type.slug, name: type.name })),
          ]}
          onChange={(id) => setDraft((current) => ({ ...current, type: id }))}
        />
        <SingleSelect
          label={copy.sortBy}
          value={draft.sort}
          options={[
            { id: 'relevance', name: copy.sortRelevance },
            { id: 'updated', name: copy.sortUpdated },
          ]}
          onChange={(id) =>
            setDraft((current) => ({ ...current, sort: id === 'updated' ? 'updated' : 'relevance' }))
          }
        />
      </div>

      <div className="help-kb-filters__actions">
        <button
          type="button"
          className="help-kb-filters__apply"
          disabled={unchanged}
          onClick={() =>
            go({
              ...query,
              brands: draft.brands,
              categories: draft.categories,
              type: draft.type || null,
              sort: draft.sort,
            })
          }
        >
          {copy.apply}
        </button>
      </div>

      {chips.length ? (
        <div className="help-kb-filters__active">
          <p>{copy.activeFilters}</p>
          <div className="help-kb-chip-row">
            {chips.map((chip) => (
              <button key={chip.key} type="button" className="help-kb-chip" onClick={chip.clear}>
                <span>{chip.label}</span>
                <X aria-hidden className="help-kb-chip__close" />
                <span className="sr-only">{fillCopy(copy.removeFilter, { name: chip.label })}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
