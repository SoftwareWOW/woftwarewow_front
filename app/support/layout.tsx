import { HelpSupportProviders } from '@/components/wow/help-support/HelpSupportProviders'
import { staticFooterMainClass } from '@/components/wow/footer-layout'
import WowFooter from '@/components/wow/WowFooter'
import { getDictionary } from '@/i18n/dictionary'
import { resolveHelpSupportLocale } from '@/lib/help-support-locale'
import { outfit, seasons } from '@/utils/fonts'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@/scss/main.scss'
import '@/app/support/support-theme.css'

export async function generateMetadata(): Promise<Metadata> {
  const { supportPortal } = await getDictionary(await resolveHelpSupportLocale())
  return { title: supportPortal.metaTitle, description: supportPortal.metaDescription }
}

export default async function SupportLayout({ children }: { children: ReactNode }) {
  const locale = await resolveHelpSupportLocale()
  const dictionary = await getDictionary(locale)

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${outfit.variable} ${seasons.variable} antialiased support-shell`}>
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
