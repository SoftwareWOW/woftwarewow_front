'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useLandingImage } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import Image from 'next/image'
import { HOST_HERO } from './host-content'
import type { LocalizedHostContent } from './localize-host-content'

type HostHeroProps = {
  content?: LocalizedHostContent['hero']
}

const HostHero = ({ content = HOST_HERO }: HostHeroProps = {}) => {
  const hero = content
  const heroImage = hero.images[0]
  const heroSrc = useLandingImage(LANDING_SECTION_KEYS.wowHost.hero, 0, heroImage.src)

  return (
       <section className="relative overflow-hidden bg-background px-3 pt-10 transition-colors duration-300 dark:bg-background sm:pt-10 md:px-4 lg:pt-12 xl:pt-14">
      <div className="relative z-10 mx-auto max-w-[1320px]">
        <RevealWrapper className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14 xl:gap-16">
          <div className="w-full max-w-[640px] text-center lg:text-left">
            <SectionLabel className="mx-auto mb-4 lg:mx-0">{hero.badgeTitle}</SectionLabel>

            <h1 className="text-[clamp(2rem,5vw,4rem)] font-light leading-[1.1] tracking-[-0.03em] text-[#0D0D0D] transition-colors duration-300 dark:text-[#F2F2F2]">
              {hero.titleBefore}
              <InstrumentText>{hero.titleAccent}</InstrumentText>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#808080] max-lg:mx-auto md:text-lg">
              {hero.description}
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <ButtonComponentList className="flex" itemClassName="max-md:w-full">
                <ButtonComponent href={hero.primaryCtaHref} variant="primary" fullWidth>
                  {hero.primaryCta}
                </ButtonComponent>
              </ButtonComponentList>
              <ButtonComponentList className="flex" itemClassName="max-md:w-full">
                <ButtonComponent href={hero.secondaryCtaHref} variant="secondary" fullWidth>
                  {hero.secondaryCta}
                </ButtonComponent>
              </ButtonComponentList>
            </div>
          </div>

          <figure className="w-full max-w-[560px] shrink-0 overflow-hidden rounded-2xl bg-[#D9D9D9] dark:bg-[#3A3A3A] lg:max-w-[48%]">
            <Image
              src={heroSrc}
              alt={heroImage.alt}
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

export default HostHero
