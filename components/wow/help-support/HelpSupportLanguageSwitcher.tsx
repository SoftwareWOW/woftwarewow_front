'use client'

import { VisuallyHidden } from '@/components/shared/VisuallyHidden'
import type { Locale } from '@/i18n/config'
import { localeCookies } from '@/lib/help-support-cookie'
import type { Dictionary } from '@/i18n/types'
import * as Dialog from '@radix-ui/react-dialog'
import { useLocale } from 'next-intl'
import { useCallback, useTransition } from 'react'

type HelpSupportLanguageSwitcherProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  dictionary: Dictionary['languageSwitcher']
  /** This same page in each language. Without it, the page reloads in the new language. */
  alternates?: Partial<Record<Locale, string>>
}

export function HelpSupportLanguageSwitcher({
  open,
  onOpenChange,
  dictionary,
  alternates,
}: HelpSupportLanguageSwitcherProps) {
  const currentLocale = useLocale() as Locale
  const [isPending, startTransition] = useTransition()

  const handleSelect = useCallback(
    (locale: Locale) => {
      if (locale === currentLocale) {
        onOpenChange(false)
        return
      }

      onOpenChange(false)
      startTransition(() => {
        for (const cookie of localeCookies(locale, window.location.hostname)) document.cookie = cookie
        const target = alternates?.[locale]
        if (target) window.location.assign(target)
        else window.location.reload()
      })
    },
    [alternates, currentLocale, onOpenChange],
  )

  return (
    <>
      {isPending ? (
        <div
          className="pointer-events-none fixed inset-x-0 top-0 z-[1200] h-0.5 overflow-hidden bg-primary/15"
          aria-hidden
        >
          <div className="h-full w-1/3 animate-pulse bg-primary" />
        </div>
      ) : null}
      <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[1100] bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-[1101] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-radius-sm border border-[#1515151A] bg-[#EDF0F5] p-6 outline-none dark:border-[#EDF0F51A] dark:bg-[#151515]">
            <VisuallyHidden>
              <Dialog.Title>{dictionary.title}</Dialog.Title>
              <Dialog.Description>{dictionary.description}</Dialog.Description>
            </VisuallyHidden>

            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 className="font-outfit text-xl font-light text-secondary dark:text-backgroundBody">
                  {dictionary.title}
                </h2>
                <p className="mt-2 font-outfit text-sm font-light text-colorText dark:text-dark-100">
                  {dictionary.description}
                </p>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="flex size-9 shrink-0 items-center justify-center rounded-radius-sm border border-secondary/10 text-secondary transition hover:bg-black/5 dark:border-dark dark:text-backgroundBody dark:hover:bg-white/5"
                  aria-label={dictionary.close}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path
                      d="M3 3L13 13M13 3L3 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </Dialog.Close>
            </div>

            <div
              role="radiogroup"
              aria-label={dictionary.title}
              aria-busy={isPending || undefined}
              className="max-h-[min(60vh,420px)] space-y-2 overflow-y-auto pe-1"
            >
              {dictionary.options.map((option) => {
                const isSelected = option.locale === currentLocale

                return (
                  <button
                    key={option.locale}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isPending}
                    onClick={() => handleSelect(option.locale as Locale)}
                    className={`flex w-full items-center justify-between gap-3 rounded-radius-sm border px-4 py-3 text-left transition ${
                      isSelected
                        ? 'border-primary bg-primary/5 dark:bg-primary/10'
                        : 'border-[#1515151A] hover:bg-black/[0.02] dark:border-[#EDF0F51A] dark:hover:bg-white/[0.03]'
                    } ${isPending ? 'cursor-wait opacity-80' : ''}`}
                  >
                    <div className="min-w-0">
                      <p className="font-outfit text-sm font-light text-secondary dark:text-backgroundBody">
                        {option.name}
                      </p>
                      <p className="mt-0.5 font-outfit text-xs font-light uppercase tracking-wider text-colorText dark:text-dark-100">
                        {option.code}
                      </p>
                    </div>
                    <span
                      className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-primary bg-primary text-white'
                          : 'border-secondary/20 dark:border-dark'
                      }`}
                      aria-hidden
                    >
                      {isSelected ? (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 6L5 8.5L9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : null}
                    </span>
                  </button>
                )
              })}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
