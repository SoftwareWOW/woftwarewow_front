'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useDivisionLandingImages } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import { resolveLandingImage } from '@/lib/strapi/division-landing/resolve-landing-image'
import HubExploreTopicCard from './HubExploreTopicCard'
import { HUB_EXPLORE, HUB_SECTION_INNER, HUB_SECTION_SHELL } from './hub-content'

export type HubExploreSectionContent = {
  id?: string
  eyebrow: string
  titleBefore: string
  titleAccent?: string
  description: string
  topics: ReadonlyArray<{
    slug: string
    title: string
    description: string
    coverImage: string
    href: string
  }>
}

type HubExploreSectionProps = {
  section?: HubExploreSectionContent
  useCmsTopics?: boolean
  /** Centered eyebrow / title / description (hub service pages). */
  centeredHeader?: boolean
}

export default function HubExploreSection({
  section = HUB_EXPLORE,
  useCmsTopics = false,
  centeredHeader = false,
}: HubExploreSectionProps) {
  const imageMap = useDivisionLandingImages()

  return (
    <section id={section.id} className={`scroll-mt-28 ${HUB_SECTION_SHELL}`}>
      <div className={HUB_SECTION_INNER}>
        {centeredHeader ? (
          <div className="mb-2 text-center md:mb-4">
            <RevealWrapper className="reveal-me mb-4 flex justify-center">
              <SectionLabel>{section.eyebrow}</SectionLabel>
            </RevealWrapper>
            <TextAppearAnimation>
              <h2 className="text-appear">
                {section.titleBefore}
                {section.titleAccent ? <InstrumentText>{section.titleAccent}</InstrumentText> : null}
              </h2>
            </TextAppearAnimation>
            <RevealWrapper className="reveal-me mt-4">
              <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#808080]">{section.description}</p>
            </RevealWrapper>
          </div>
        ) : (
          <RevealWrapper className="reveal-me flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <SectionLabel className="mb-4">{section.eyebrow}</SectionLabel>
              <TextAppearAnimation>
                <h2 className="text-appear">
                  {section.titleBefore}
                  {section.titleAccent ? <InstrumentText>{section.titleAccent}</InstrumentText> : null}
                </h2>
              </TextAppearAnimation>
            </div>
            <p className="max-w-lg text-base leading-relaxed text-[#808080] lg:max-w-[470px] lg:text-right">
              {section.description}
            </p>
          </RevealWrapper>
        )}

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {section.topics.map((topic, index) => (
            <HubExploreTopicCard
              key={topic.slug}
              title={topic.title}
              description={topic.description}
              image={
                useCmsTopics
                  ? topic.coverImage
                  : resolveLandingImage(
                      imageMap,
                      LANDING_SECTION_KEYS.wowHub.explore,
                      index,
                      topic.coverImage,
                    )
              }
              href={topic.href}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
