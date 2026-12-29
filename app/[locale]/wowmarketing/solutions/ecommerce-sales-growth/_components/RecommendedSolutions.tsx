import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import type { CmsTechnologiesSection } from '@/lib/strapi/mappers/page-sections'
import { mergeFeatureItems, mergeSectionHeader } from '@/lib/strapi/cms-section-props'
import { ArrowUpRight } from 'lucide-react'
import Link from '@/components/shared/SiteLink'

const DEFAULT_PACKAGES = [
  {
    number: '01',
    title: 'Website Growth Engine',
    description: 'Turn your storefront into a stronger growth channel.',
    href: '/packages/website-growth-engine',
  },
  {
    number: '02',
    title: 'Sales Acceleration',
    description: 'Build smarter funnels, CRM systems, customer journeys, follow-up, and conversion systems.',
    href: '/packages/sales-acceleration',
  },
  {
    number: '03',
    title: 'AI Automation',
    description: 'Automate repetitive commerce operations, customer communication, data workflows, and internal processes.',
    href: '/packages/ai-automation',
  },
]

/** Layout: Home-19 OurExpertiseV2 — 3-card row with WowProjects arrow. */
type RecommendedSolutionsProps = Partial<CmsTechnologiesSection>

const RecommendedSolutions = ({ eyebrow, title, accentTitle, description, items }: RecommendedSolutionsProps = {}) => {
  const header = mergeSectionHeader({ eyebrow, title, accentTitle, description }, { eyebrow, title, accentTitle, description })
  const mergedItems = mergeFeatureItems(DEFAULT_PACKAGES, items)

  return (
    <section>
      <div className="container">
        <div className="mb-8 text-center md:mb-14">
          <RevealWrapper className="reveal-me mb-3 flex justify-center">
            <SectionLabel>{header.eyebrow}</SectionLabel>
          </RevealWrapper>
          <TextAppearAnimation>
            <h2 className="text-appear my-3">
              {header.title}
              {header.accentTitle ? (
                <>
                  {' '}
                  <InstrumentText>{header.accentTitle}</InstrumentText>
                </>
              ) : null}
            </h2>
          </TextAppearAnimation>
          {header.description ? (
            <TextAppearAnimation>
              <p className="text-appear text-[#808080]">{header.description}</p>
            </TextAppearAnimation>
          ) : null}
        </div>
        <article>
          <RevealWrapper className="reveal-me flex flex-col gap-[30px] max-lg:flex-wrap md:flex-row">
            {mergedItems.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="group flex min-h-[280px] flex-1 flex-col rounded-radius-md border px-[30px] py-10 dark:border-dark"
              >
                <span className="font-instrument text-5xl italic leading-none">{item.number}</span>
                <h5 className="mb-2.5 mt-8">{item.title}</h5>
                <p className="text-[#808080]">{item.description}</p>

                <div className="mt-auto flex justify-end pt-8 lg:pt-10">
                  <figure className="relative size-[60px] shrink-0 overflow-hidden rounded-radius-sm bg-primary md:size-[65px] lg:size-[79px]">
                    <ArrowUpRight
                      aria-hidden
                      className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 !stroke-white !text-white opacity-100 transition-all duration-500 group-hover:-translate-y-12 group-hover:translate-x-8 group-hover:opacity-0"
                      strokeWidth={2}
                    />
                    <ArrowUpRight
                      aria-hidden
                      className="absolute size-10 -translate-x-4 translate-y-12 !stroke-white !text-white opacity-0 transition-all duration-500 group-hover:translate-x-[19px] group-hover:translate-y-5 group-hover:opacity-100"
                      strokeWidth={2}
                    />
                  </figure>
                </div>
              </Link>
            ))}
          </RevealWrapper>
        </article>
      </div>
    </section>
  )
}

export default RecommendedSolutions
