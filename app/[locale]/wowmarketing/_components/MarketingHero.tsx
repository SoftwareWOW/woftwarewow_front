'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useLandingImage } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import Image from 'next/image'
import { MARKETING_HERO } from './marketing-content'
import type { LocalizedMarketingContent } from './localize-marketing-content'

type MarketingHeroProps = {
  content?: LocalizedMarketingContent['hero']
}

export default function MarketingHero({ content = MARKETING_HERO }: MarketingHeroProps = {}) {
  const hero = content
  const heroSrc = useLandingImage(LANDING_SECTION_KEYS.wowMarketing.hero, 0, hero.image.src)

  return (
    <section className="relative overflow-hidden bg-background px-3 pt-[30px] transition-colors duration-300 dark:bg-background md:px-4 md:pt-[40px] xl:pt-[50px]">
      <div className="relative z-10 mx-auto max-w-[1320px]">
        <RevealWrapper className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14 xl:gap-16">
          <div className="w-full max-w-[640px] text-center lg:text-left">
      

            <h1 className="text-[clamp(2rem,5vw,4rem)] font-light leading-[1.1] tracking-[-0.03em] text-[#0D0D0D] transition-colors duration-300 dark:text-[#F2F2F2]">
              {hero.titleBefore}{' '}
              <InstrumentText>{hero.titleAccent}</InstrumentText>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#808080] max-lg:mx-auto md:text-lg">
              {hero.description}
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <ButtonComponentList className="flex" itemClassName="max-md:w-full">
                <ButtonComponent href="/meet" variant="primary" fullWidth>
                  {hero.primaryCta}
                </ButtonComponent>
              </ButtonComponentList>
              <ButtonComponentList className="flex" itemClassName="max-md:w-full">
                <ButtonComponent href="/services" variant="secondary" fullWidth>
                  {hero.secondaryCta}
                </ButtonComponent>
              </ButtonComponentList>
            </div>
          </div>

          <figure className="w-full max-w-[560px] shrink-0 overflow-hidden rounded-radius-md bg-background transition-colors duration-300 dark:bg-background lg:max-w-[48%]">
            <Image
              src={heroSrc}
              alt={hero.image.alt}
              width={720}
              height={720}
              priority
              className="h-auto w-full object-cover"
            />
          </figure>
        </RevealWrapper>
      </div>
    </section>
  )
}
