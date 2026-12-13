import { HelpdeskConversations } from 'better-helpdesk/widget'

export const dynamic = 'force-dynamic'

/**
 * Customer support page powered by Better Helpdesk.
 * No global floating widget — conversations live on this page only.
 */
export default function SupportPage() {
  const helpUrl = process.env.HELPWELL_PUBLIC_URL?.trim() || '/help'
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || '/'

  return (
    <main className="support-page">
      <header className="support-page__header">
        <p className="support-page__brand">Software WOW</p>
        <h1 className="support-page__title">Support</h1>
        <p className="support-page__lede">
          Submit a request, report an issue, or continue an existing conversation with the Software
          WOW support team.
        </p>
        <div className="support-page__actions">
          <a className="support-page__link support-page__link--primary" href={helpUrl}>
            Browse Help Center
          </a>
          <a className="support-page__link" href={siteUrl}>
            Back to website
          </a>
        </div>
      </header>

      <section className="support-page__panel" aria-label="Support conversations">
        <HelpdeskConversations inbox="support" locale="en" api="/api/helpdesk" theme="auto" />
      </section>

      <p className="support-page__footnote">
        Looking for guides and FAQs instead? Visit the{' '}
        <a href={helpUrl}>Help Center</a>. Ticket history for signed-in customers follows your
        identity configuration; anonymous visitors can still open a public support request.
      </p>
    </main>
  )
}
