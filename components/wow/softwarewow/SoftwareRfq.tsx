import Faq from '@/components/wow/LandascapComponets/Faq'
import {
  SOFTWAREWOW_FAQS,
  SOFTWAREWOW_SECTION_SHELL,
} from '@/app/[locale]/softwarewow/_components/softwarewow-content'
import type { LocalizedSoftwareWowContent } from '@/app/[locale]/softwarewow/_components/localize-softwarewow-content'

type SoftwareRfqProps = {
  faqs?: LocalizedSoftwareWowContent['faqs']
}

/** Same layout as websites FAQ; width aligned with division `container`. */
export default function SoftwareRfq({ faqs = SOFTWAREWOW_FAQS }: SoftwareRfqProps) {
  return (
    <Faq
      faqs={[...faqs]}
      sectionClassName={`${SOFTWAREWOW_SECTION_SHELL} relative overflow-x-clip`}
      innerClassName="container relative z-10"
    />
  )
}
