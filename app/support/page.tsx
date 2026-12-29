import { HelpSupportNavbar } from '@/components/wow/help-support/HelpSupportNavbar'
import { SupportPortal } from '@/app/support/SupportPortal'
import { getDictionary } from '@/i18n/dictionary'
import { resolveHelpSupportLocale } from '@/lib/help-support-locale'
import { helpLocaleHref } from '@/lib/help-kb/locale'
import { siteHomeUrl, supportPortalHref } from '@/lib/help-support-urls'

export const dynamic = 'force-dynamic'

/**
 * Customer support portal: passwordless email OTP → Create a Ticket / My Tickets.
 */
export default async function SupportPage() {
  const locale = await resolveHelpSupportLocale()
  const dictionary = await getDictionary(locale)
  const helpUrl = helpLocaleHref(locale)
  const supportUrl = supportPortalHref()
  const copy = dictionary.helpSupportChrome

  return (
    <main className="support-page">
      <HelpSupportNavbar
        homeHref={supportUrl}
        homeLabel={copy.home}
        navbar={dictionary.navbar}
        languageSwitcher={dictionary.languageSwitcher}
        links={[
          { id: 'help', label: copy.help, href: helpUrl },
          { id: 'rfq', label: copy.requestQuote, href: `${siteHomeUrl()}/${locale}/quotation` },
        ]}
      />

      <div className="support-page__body">
        <header className="support-page__header">
          <h1 className="support-page__title">{copy.supportTitle}</h1>
        </header>

        <SupportPortal locale={locale} copy={dictionary.supportPortal} />
      </div>
    </main>
  )
}
