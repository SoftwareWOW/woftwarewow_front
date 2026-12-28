'use client'

import { useEffect, useId, useRef, useState } from 'react'

import type { Locale } from '@/i18n/config'
import type { HelpCenterCopy } from '@/i18n/types'
import { helpKbArticleHref, helpKbSearchHref } from '@/lib/help-kb/urls'

type Suggestion = {
  slug: string
  title: string
  description: string
}

type HelpSearchBoxProps = {
  locale: Locale
  copy: HelpCenterCopy
  defaultValue?: string
  action?: string
  hiddenFields?: Array<{ name: string; value: string }>
  autoFocus?: boolean
}

export function HelpSearchBox({
  locale,
  copy,
  defaultValue = '',
  action,
  hiddenFields = [],
  autoFocus = false,
}: HelpSearchBoxProps) {
  const inputId = useId()
  const listId = useId()
  const [value, setValue] = useState(defaultValue)
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [open, setOpen] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    const query = value.trim()
    if (query.length < 2) {
      setSuggestions([])
      setOpen(false)
      return
    }

    const handle = window.setTimeout(() => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      fetch(`/api/help/suggest?q=${encodeURIComponent(query)}&locale=${locale}`, { signal: controller.signal })
        .then((response) => (response.ok ? response.json() : { suggestions: [] }))
        .then((payload: { suggestions?: Suggestion[] }) => {
          setSuggestions(payload.suggestions ?? [])
          setOpen(Boolean(payload.suggestions?.length))
        })
        .catch(() => {
          if (!controller.signal.aborted) setSuggestions([])
        })
    }, 180)

    return () => window.clearTimeout(handle)
  }, [locale, value])

  return (
    <form className="help-kb-search" action={action ?? helpKbSearchHref({}, locale)} method="get" role="search">
      {hiddenFields.map((field) => (
        <input key={`${field.name}:${field.value}`} type="hidden" name={field.name} value={field.value} />
      ))}
      <label className="sr-only" htmlFor={inputId}>
        {copy.searchLabel}
      </label>
      <div className="help-kb-search__field">
        <input
          id={inputId}
          type="search"
          name="q"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onFocus={() => setOpen(suggestions.length > 0)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          placeholder={copy.searchPlaceholder}
          autoComplete="off"
          autoFocus={autoFocus}
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open}
        />
        {open ? (
          <ul
            id={listId}
            className="help-kb-suggest"
            role="listbox"
            onMouseDown={(event) => event.preventDefault()}
          >
            {suggestions.map((item) => (
              <li key={item.slug} role="option">
                <a href={helpKbArticleHref(item.slug, locale)}>
                  <span>{item.title}</span>
                  {item.description ? <small>{item.description}</small> : null}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <button type="submit">{copy.searchButton}</button>
    </form>
  )
}
