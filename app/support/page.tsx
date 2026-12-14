import { HelpdeskConversations } from 'better-helpdesk/widget'
import { SupportNav } from '@/app/support/SupportNav'

export const dynamic = 'force-dynamic'

/**
 * Customer support page powered by Better Helpdesk.
 * No global floating widget — conversations live on this page only.
 */
export default function SupportPage() {
  // Relative paths + fixed site origin — never follow localhost* env in production.
  const helpUrl = '/help'
  const supportUrl = '/support'
  const siteUrl = 'https://wow.onl'

  return (
    <main className="support-page">
      {/* Outer frame matches WowNavbar: px-[15px] pt-2 md:px-4 lg:px-8 */}
      <div className="support-page__chrome">
        <div className="support-page__chrome-inner">
          <SupportNav helpUrl={helpUrl} supportUrl={supportUrl} siteUrl={siteUrl} />
        </div>
      </div>

      <div className="support-page__body">
        <header className="support-page__header">
          <p className="support-page__brand">Support</p>
          <h1 className="support-page__title">How can we help?</h1>
          <p className="support-page__lede">
            Submit a request, report an issue, or continue an existing conversation with the WOW
            Superagency support team.
          </p>
        </header>

        <section className="support-page__panel" aria-label="Support conversations">
          <HelpdeskConversations inbox="support" locale="en" api="/api/helpdesk" theme="auto" />
        </section>

        <p className="support-page__footnote">
          Looking for guides and FAQs instead? Visit the <a href={helpUrl}>Help Center</a>. Need a
          project estimate? <a href="/quotation">Request a quote</a>.
        </p>
      </div>
    </main>
  )
}
