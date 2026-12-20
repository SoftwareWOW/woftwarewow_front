import Image from 'next/image'

import { helpKbSupportHref } from '@/lib/help-kb/urls'
import bigArrowIcon from '@/public/images/icons/big-arrow-Icon-dark.svg'

export function HelpSupportCta({ headingId = 'help-kb-support-title' }: { headingId?: string }) {
  return (
    <section className="help-kb-support" aria-labelledby={headingId}>
      <div className="help-kb-support__copy">
        <h2 id={headingId}>Still need help?</h2>
        <p>Can't find what you're looking for? Our customer support team is here to assist you.</p>
      </div>
      <a className="help-kb-support__cta" href={helpKbSupportHref()} aria-label="Contact Customer Support">
        <span className="help-kb-support__cta-frame">
          <span className="help-kb-support__cta-inner">
            <Image
              src={bigArrowIcon}
              alt=""
              aria-hidden="true"
              className="help-kb-support__arrow help-kb-support__arrow--idle"
            />
            <Image
              src={bigArrowIcon}
              alt=""
              aria-hidden="true"
              className="help-kb-support__arrow help-kb-support__arrow--hover"
            />
          </span>
        </span>
      </a>
    </section>
  )
}
