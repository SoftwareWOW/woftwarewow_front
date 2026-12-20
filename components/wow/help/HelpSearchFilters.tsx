'use client'

import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { helpCenterHref } from '@/lib/help-support-urls'
import { helpKbSearchHref } from '@/lib/help-kb/urls'
import type { HelpKbArticleType, HelpKbBrand, HelpKbCategory, HelpKbQuery } from '@/lib/help-kb/types'

type HelpSearchFiltersProps = {
  brands: HelpKbBrand[]
  categories: HelpKbCategory[]
  types: HelpKbArticleType[]
  query: HelpKbQuery
}

type FilterOption = {
  id: string
  name: string
}

function go(query: HelpKbQuery) {
  window.location.assign(helpKbSearchHref(query))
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
                  className={`help-kb-filter__option${active ? ' is-active' : ''}`}
                  onClick={() => onToggle(option.id)}
                >
                  {option.name}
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

export function HelpSearchFilters({ brands, categories, types, query }: HelpSearchFiltersProps) {
  const chips = [
    ...query.brands.map((id) => ({
      key: `division:${id}`,
      label: brands.find((brand) => brand.id === id)?.name ?? id,
      clear: () => go({ ...query, brands: query.brands.filter((item) => item !== id) }),
    })),
    ...query.categories.map((slug) => ({
      key: `category:${slug}`,
      label: categories.find((category) => category.slug === slug)?.name ?? slug,
      clear: () => go({ ...query, categories: query.categories.filter((item) => item !== slug) }),
    })),
    ...(query.type
      ? [
          {
            key: `type:${query.type}`,
            label: types.find((type) => type.slug === query.type)?.name ?? query.type,
            clear: () => go({ ...query, type: null }),
          },
        ]
      : []),
  ]

  return (
    <section className="help-kb-filters" aria-labelledby="help-kb-filters-title">
      <div className="help-kb-filters__head">
        <h2 id="help-kb-filters-title">
          <SlidersHorizontal aria-hidden className="help-kb-filters__icon" />
          Filter articles
        </h2>
        <a className="help-kb-clear" href={helpCenterHref()}>
          Reset filters
        </a>
      </div>

      <div className="help-kb-filters__grid">
        <MultiSelect
          label="Division"
          allLabel="All divisions"
          selectedLabel={(count) => `${count} ${count === 1 ? 'division' : 'divisions'} selected`}
          options={brands.map((brand) => ({ id: brand.id, name: brand.name }))}
          selected={query.brands}
          onToggle={(id) =>
            go({
              ...query,
              brands: query.brands.includes(id)
                ? query.brands.filter((item) => item !== id)
                : [...query.brands, id],
            })
          }
        />
        <MultiSelect
          label="Category"
          allLabel="All categories"
          selectedLabel={(count) => `${count} ${count === 1 ? 'category' : 'categories'} selected`}
          options={categories.map((category) => ({ id: category.slug, name: category.name }))}
          selected={query.categories}
          onToggle={(slug) =>
            go({
              ...query,
              categories: query.categories.includes(slug)
                ? query.categories.filter((item) => item !== slug)
                : [...query.categories, slug],
            })
          }
        />
        <SingleSelect
          label="Article type"
          value={query.type ?? ''}
          options={[
            { id: '', name: 'All article types' },
            ...types.map((type) => ({ id: type.slug, name: type.name })),
          ]}
          onChange={(id) => go({ ...query, type: id || null })}
        />
        <SingleSelect
          label="Sort by"
          value={query.sort}
          options={[
            { id: 'relevance', name: 'Most relevant' },
            { id: 'updated', name: 'Recently updated' },
          ]}
          onChange={(id) => go({ ...query, sort: id === 'updated' ? 'updated' : 'relevance' })}
        />
      </div>

      {chips.length ? (
        <div className="help-kb-filters__active">
          <p>Active filters</p>
          <div className="help-kb-chip-row">
            {chips.map((chip) => (
              <button key={chip.key} type="button" className="help-kb-chip" onClick={chip.clear}>
                <span>{chip.label}</span>
                <X aria-hidden className="help-kb-chip__close" />
                <span className="sr-only">Remove {chip.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
