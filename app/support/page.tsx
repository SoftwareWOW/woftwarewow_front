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
      <div className="support-page__chrome">
        <header className="support-page__nav">
          <a className="support-page__logo" href={siteUrl}>
            Software WOW
          </a>
          <div className="support-page__nav-actions">
            <a className="support-page__link" href={helpUrl}>
              Help
            </a>
            <a className="support-page__link support-page__link--primary" href={siteUrl}>
              Website
            </a>
          </div>
        </header>
      </div>

      <header className="support-page__header">
        <p className="support-page__brand">Support</p>
        <h1 className="support-page__title">How can we help?</h1>
        <p className="support-page__lede">
          Submit a request, report an issue, or continue an existing conversation with the Software
          WOW support team.
        </p>
      </header>

      <section className="support-page__panel" aria-label="Support conversations">
        <HelpdeskConversations inbox="support" locale="en" api="/api/helpdesk" theme="auto" />
      </section>

      <p className="support-page__footnote">
        Looking for guides and FAQs instead? Visit the <a href={helpUrl}>Help Center</a>.
      </p>
    </main>
  )
}
