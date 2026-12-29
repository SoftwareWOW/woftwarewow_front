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
  const locale = await resolveHelpSupportLocale()
  const { supportPortal } = await getDictionary(locale)
  const title = supportPortal.metaTitle
  const description = supportPortal.metaDescription
  const image = 'https://wow.onl/images/wow/og-default.jpg'
  return {
    title,
    description,
    // One address for the portal: links with ?ticket=… open the same page and must not be indexed separately.
    alternates: { canonical: 'https://support.wow.onl' },
    openGraph: {
      title,
      description,
      url: 'https://support.wow.onl',
      type: 'website',
      siteName: 'WOW Superagency',
      locale: locale.replace('-', '_'),
      images: [{ url: image, width: 1200, height: 630, alt: 'WOW Superagency' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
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
