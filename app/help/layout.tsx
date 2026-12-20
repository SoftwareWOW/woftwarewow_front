import { HelpSupportProviders } from '@/components/wow/help-support/HelpSupportProviders'
import { staticFooterMainClass } from '@/components/wow/footer-layout'
import WowFooter from '@/components/wow/WowFooter'
import { getDictionary } from '@/i18n/dictionary'
import { resolveHelpSupportLocale } from '@/lib/help-support-locale'
import { outfit, seasons } from '@/utils/fonts'
import type { ReactNode } from 'react'
import '@/scss/main.scss'
import '@/app/help/help-content.css'

export const metadata = {
  title: 'How can we help you? · WOW Superagency',
  description:
    'Explore our knowledge base, discover our brands and divisions, find answers to frequently asked questions, and access helpful guides and resources.',
}

export default async function HelpLayout({ children }: { children: ReactNode }) {
  const locale = await resolveHelpSupportLocale()
  const dictionary = await getDictionary(locale)

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${outfit.variable} ${seasons.variable} antialiased help-shell`}>
        <HelpSupportProviders
          locale={locale}
          messages={dictionary as unknown as import('next-intl').AbstractIntlMessages}
        >
          <div className="wow-brand-surface">
            <div className={staticFooterMainClass}>{children}</div>
            <WowFooter footer={dictionary.footer} staticFooter />
          </div>
        </HelpSupportProviders>
      </body>
    </html>
  )
}
