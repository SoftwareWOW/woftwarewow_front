'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useDivisionLandingImages } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import { resolveLandingImage } from '@/lib/strapi/division-landing/resolve-landing-image'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'
import { IMPACT_SERVICES } from './impact-content'
import type { LocalizedImpactContent } from './localize-impact-content'

type ServiceItem = LocalizedImpactContent['services']['items'][number]

type ImpactServicesSectionProps = {
  content?: LocalizedImpactContent['services']
  items?: readonly ServiceItem[]
}

export default function ImpactServicesSection({
  content = IMPACT_SERVICES,
  items: itemsFromCms,
}: ImpactServicesSectionProps = {}) {
  const section = content
  const imageMap = useDivisionLandingImages()
  const useCmsItems = Boolean(itemsFromCms)
  const displayItems = itemsFromCms ?? section.items

  return (
    <section id="services" className="scroll-mt-28 bg-background transition-colors duration-300 dark:bg-background">
      <div className="container">
        <div className="text-center">
          <RevealWrapper className="mb-3 flex justify-center">
            <SectionLabel>{section.eyebrow}</SectionLabel>
          </RevealWrapper>
          <TextAppearAnimation>
            <h2 className="text-appear mb-3 text-center">
              {section.titleBefore}
              <InstrumentText>{section.titleAccent}</InstrumentText>
            </h2>
          </TextAppearAnimation>
          <TextAppearAnimation>
            <p className="text-appear mx-auto mb-10 max-w-[770px] text-[#808080] lg:mb-20">{section.description}</p>
          </TextAppearAnimation>
        </div>

        <div className="mb-[60px] space-y-[30px]">
          {displayItems.map((item, index) => (
            <RevealWrapper
              key={item.index}
              className="underline-hover-effect reveal-me group relative flex w-full flex-col items-center lg:flex-row"
            >
              <figure className="relative -z-30 aspect-[870/580] w-full max-w-[870px] overflow-hidden rounded-radius-md">
                <Link href={item.href} className="relative block h-full w-full" aria-label={`View ${item.title}`}>
                  <Image
                    src={
                      useCmsItems
                        ? item.image
                        : resolveLandingImage(
                            imageMap,
                            LANDING_SECTION_KEYS.wowImpact.services,
                            index,
                            item.image,
                          )
                    }
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 870px"
                    className="rounded-radius-md object-cover transition-all duration-500 group-hover:rotate-3 group-hover:scale-125"
                  />
                </Link>
              </figure>

              <div className="z-30 w-full rounded-radius-sm border border-black/10 bg-backgroundBody p-[30px] dark:border-white/10 dark:bg-dark max-md:-mt-5 lg:absolute lg:right-0 lg:max-w-[570px]">
                <p className="mb-3.5 text-sm font-light uppercase leading-6 tracking-[3px] text-black dark:text-white">
                  {item.index}
                </p>
                <div className="blog-title mb-3.5 lg:mb-5">
                  <Link href={item.href} aria-label={`View ${item.title}`}>
                    <h3 className="text-[25px] md:text-3xl lg:text-4xl lg:leading-[1.2] lg:tracking-[-0.72px]">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="mt-3 text-lg text-[#808080]">{item.tagline}</p>
                </div>
                <p className="mb-10 text-base font-light leading-[25.6px] tracking-[0.32px] text-[#808080]">
                  {item.description}
                </p>

                <ButtonComponentList className="flex" itemClassName="block">
                  <ButtonComponent href={item.href} variant="white" ariaLabel={item.button}>
                    {item.button}
                  </ButtonComponent>
                </ButtonComponentList>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
