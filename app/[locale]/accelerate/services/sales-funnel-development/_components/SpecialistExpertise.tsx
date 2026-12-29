import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import TextAppearAnimation02 from '@/components/animation/TextAppearAnimation02'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import WowText from '@/components/wow/shared/WowText'
import { WowDivisionLogo } from '@/components/wow/nav/WowDivisionLogo'
import type { DivisionId } from '@/components/wow/nav/nav-brand-assets'
import Link from '@/components/shared/SiteLink'
import { mergeFeatureItems } from '@/lib/strapi/cms-section-props'
import type { CmsTechnologiesSection } from '@/lib/strapi/mappers/page-sections'

const CARD_LOGO_CLASS = 'h-7 w-auto max-w-[min(100%,14rem)] object-contain object-left lg:h-8'

const DEFAULT_ITEMS: { name: string; description: string; divisionId?: DivisionId }[] = [
  { name: 'Websites', description: 'Website strategy & development', divisionId: 'wowWebsites' },
  { name: 'Design', description: 'UX/UI & creative', divisionId: 'wowDesign' },
  { name: 'Marketing', description: 'SEO & acquisition', divisionId: 'wowMarketing' },
  { name: 'Host', description: 'Hosting & infrastructure', divisionId: 'wowHost' },
  { name: 'Accelerate', description: 'Conversion & funnels', divisionId: 'wowAccelerate' },
  { name: 'Intelligence', description: 'AI & personalization', divisionId: 'wowIntelligence' },
]

type ContentItem = { title: string; description?: string; divisionId?: DivisionId }

const ArrowButton = () => (
  <div className="flex items-center justify-center overflow-hidden rounded-radius-sm border p-8 transition-colors duration-[400ms] ease-team-bezier group-hover:bg-secondary dark:border-dark dark:group-hover:bg-backgroundBody max-lg:size-16 lg:h-24 lg:w-[92px]">
    <span className="translate-x-4 transition-transform duration-[400ms] group-hover:translate-x-20">
      <svg xmlns="http://www.w3.org/2000/svg" width={33} height={32} viewBox="0 0 33 32" fill="none" aria-hidden>
        <path
          d="M5.11377 16H27.1138"
          className="stroke-secondary dark:stroke-backgroundBody"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.1138 7L27.1138 16L18.1138 25"
          className="stroke-secondary dark:stroke-backgroundBody"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <span className="-translate-x-24 transition-transform duration-[400ms] group-hover:-translate-x-[18px]">
      <svg xmlns="http://www.w3.org/2000/svg" width={33} height={32} viewBox="0 0 33 32" fill="none" aria-hidden>
        <path
          d="M5.11377 16H27.1138"
          className="stroke-backgroundBody dark:stroke-secondary"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.1138 7L27.1138 16L18.1138 25"
          className="stroke-backgroundBody dark:stroke-secondary"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  </div>
)

type Props = Partial<CmsTechnologiesSection>

/** Home-16 — ServicesV14: 6 bordered cards with arrow hover + WowText. */
const SpecialistExpertise = ({
  eyebrow = 'One Website. Specialist Expertise.',
  title = 'One website. ',
  accentTitle = 'An entire growth team behind it.',
  description =
    'Bring strategy, design, development, marketing, hosting, and optimization together through one connected team.',
  items,
}: Props = {}) => {
  const mergedItems = mergeFeatureItems(
    DEFAULT_ITEMS.map(({ name, description: desc }) => ({ title: name, description: desc })),
    items,
  ).map((item, index) => {
    const cmsItem = items?.[index] as ContentItem | undefined
    return {
      ...DEFAULT_ITEMS[index],
      name: item.title,
      description: item.description ?? DEFAULT_ITEMS[index].description,
      divisionId: cmsItem?.divisionId ?? DEFAULT_ITEMS[index].divisionId,
    }
  })

  return (
    <section>
      <div className="mb-8 text-center md:mb-16">
        <RevealWrapper className="reveal-me mb-3 flex justify-center">
          <SectionLabel>{eyebrow}</SectionLabel>
        </RevealWrapper>
        <TextAppearAnimation02>
          <h2 className="text-appear mb-3">
            {title}
            <InstrumentText>{accentTitle}</InstrumentText>
          </h2>
        </TextAppearAnimation02>
        <TextAppearAnimation>
          <p className="text-appear mx-auto max-w-[770px] text-[#808080]">{description}</p>
        </TextAppearAnimation>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-[30px] px-4 md:grid-cols-2 md:px-[30px] 2xl:grid-cols-3">
        {mergedItems.map((team) => (
          <RevealWrapper
            key={team.name}
            className="reveal-me group border px-6 py-9 dark:border-dark lg:px-[30px] lg:py-[50px]"
          >
            <Link href="/contact" className="block">
              <h5 className="mb-2 lg:mb-3" aria-label={`WOW ${team.name}`}>
                {team.divisionId ? (
                  <WowDivisionLogo divisionId={team.divisionId} className={CARD_LOGO_CLASS} />
                ) : (
                  <>
                    <WowText className="text-2xl lg:text-3xl">WOW</WowText> {team.name}
                  </>
                )}
              </h5>
              <p className="mb-20 text-base leading-relaxed text-[#808080] lg:mb-[106px]">{team.description}</p>
              <ArrowButton />
            </Link>
          </RevealWrapper>
        ))}
      </div>
    </section>
  )
}

export default SpecialistExpertise
