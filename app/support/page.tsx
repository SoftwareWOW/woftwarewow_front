import { HelpSupportNavbar } from '@/components/wow/help-support/HelpSupportNavbar'
import { SupportPortal } from '@/app/support/SupportPortal'
import { getDictionary } from '@/i18n/dictionary'
import { resolveHelpSupportLocale } from '@/lib/help-support-locale'

export const dynamic = 'force-dynamic'

/**
 * Customer support portal: passwordless email OTP → Create a Ticket / My Tickets.
 */
export default async function SupportPage() {
  const locale = await resolveHelpSupportLocale()
  const dictionary = await getDictionary(locale)
  const helpUrl = '/help'
  const supportUrl = '/support'
  const copy = dictionary.helpSupportChrome

  return (
    <main className="support-page">
      <HelpSupportNavbar
        homeHref={supportUrl}
        homeLabel={copy.home}
        activePath={supportUrl}
        navbar={dictionary.navbar}
        languageSwitcher={dictionary.languageSwitcher}
        links={[
          { id: 'support', label: copy.support, href: supportUrl },
          { id: 'help', label: copy.help, href: helpUrl },
          { id: 'rfq', label: copy.requestQuote, href: '/quotation' },
        ]}
      />

      <div className="support-page__body">
        <header className="support-page__header">
          <p className="support-page__brand">{copy.supportBrand}</p>
          <h1 className="support-page__title">{copy.supportTitle}</h1>
        </header>

        <SupportPortal />
      </div>
    </main>
  )
}
