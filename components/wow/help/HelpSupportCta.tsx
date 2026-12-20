import { helpKbSupportHref } from '@/lib/help-kb/urls'

export function HelpSupportCta({ headingId = 'help-kb-support-title' }: { headingId?: string }) {
  return (
    <section className="help-kb-support" aria-labelledby={headingId}>
      <h2 id={headingId}>Still need help?</h2>
      <p>Can't find what you're looking for? Our customer support team is here to assist you.</p>
      <a className="help-kb-support__btn" href={helpKbSupportHref()}>
        Contact Customer Support
      </a>
    </section>
  )
}
