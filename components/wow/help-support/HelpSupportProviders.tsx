'use client'

import { ContactDialogProvider } from '@/components/wow/shared/ContactDialogProvider'
import type { Locale } from '@/i18n/config'
import { ThemeModeProvider } from '@/utils/Providers'
import type { AbstractIntlMessages } from 'next-intl'
import { NextIntlClientProvider } from 'next-intl'
import type { ReactNode } from 'react'

type HelpSupportProvidersProps = {
  locale: Locale
  messages: AbstractIntlMessages
  children: ReactNode
}

export function HelpSupportProviders({ locale, messages, children }: HelpSupportProvidersProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ThemeModeProvider>
        <ContactDialogProvider>{children}</ContactDialogProvider>
      </ThemeModeProvider>
    </NextIntlClientProvider>
  )
}
