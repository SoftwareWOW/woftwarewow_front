import Image from 'next/image'

import type { HelpCenterCopy } from '@/i18n/types'
import { helpKbSupportHref } from '@/lib/help-kb/urls'
import bigArrowIcon from '@/public/images/icons/big-arrow-Icon-dark.svg'

export function HelpSupportCta({
  copy,
  headingId = 'help-kb-support-title',
}: {
  copy: HelpCenterCopy
  headingId?: string
}) {
  return (
    <section className="help-kb-support" aria-labelledby={headingId}>
      <div className="help-kb-support__copy">
        <h2 id={headingId}>{copy.supportTitle}</h2>
        <p>{copy.supportText}</p>
      </div>
      <a className="help-kb-support__cta" href={helpKbSupportHref()} aria-label={copy.supportLink}>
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
