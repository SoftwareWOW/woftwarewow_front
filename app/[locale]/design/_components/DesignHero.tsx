'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useDivisionLandingImages } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import { resolveLandingImageList } from '@/lib/strapi/division-landing/resolve-landing-image'
import DesignHeroHoverImages from './DesignHeroHoverImages'
import { DESIGN_HERO } from './design-content'

type DesignHeroImage = { src: string; alt: string }

type DesignHeroProps = {
  badgeTitle?: string
  title?: string
  italicTitle?: string
  description?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  images?: ReadonlyArray<DesignHeroImage>
  headingId?: string
  /** When true, use provided/fallback images only (skip CMS resolve). */
  useStaticImages?: boolean
}

export default function DesignHero({
  badgeTitle = DESIGN_HERO.badgeTitle,
  title = DESIGN_HERO.title,
  italicTitle = DESIGN_HERO.italicTitle,
  description = DESIGN_HERO.description,
  primaryCta = DESIGN_HERO.primaryCta,
  secondaryCta = DESIGN_HERO.secondaryCta,
  images,
  headingId = 'wow-design-heading',
  useStaticImages = false,
}: DesignHeroProps = {}) {
  const imageMap = useDivisionLandingImages()
  const sourceImages = images?.length ? images : DESIGN_HERO.images
  const heroFallbacks = sourceImages.map((image) => image.src)
  const resolvedSrcs = useStaticImages
    ? heroFallbacks
    : resolveLandingImageList(imageMap, LANDING_SECTION_KEYS.wowDesign.hero, heroFallbacks)
  const hoverImages = sourceImages.map((image, index) => ({
    ...image,
    src: resolvedSrcs[index] ?? image.src,
  }))

  return (
    <section
      className="overflow-hidden pt-[30px] sm:pt-[30px] md:pt-[40px] lg:pt-[50px] xl:pt-[60px]"
      aria-labelledby={headingId}
    >
      <div className="relative">
        <div className="h-fw-full absolute left-1/2 top-1/2 -z-10 w-full -translate-x-1/2 -translate-y-1/2 scale-75 blur-[60px]">
          <img
            loading="eager"
            fetchPriority="high"
            src="/images/hero-gradient-bg.png"
            alt=""
            aria-hidden
            className="absolute left-[42%] top-[44%] -translate-x-1/2 -translate-y-1/2"
          />
        </div>
        <RevealWrapper className="container">
          <div className="mb-4 flex justify-center">
            <SectionLabel>{badgeTitle}</SectionLabel>
          </div>
          <h1 id={headingId} className="text-center">
            {title}
            <InstrumentText>{italicTitle}</InstrumentText>
          </h1>
          <p className="mx-auto mt-3 max-w-3xl text-center text-[#808080]">{description}</p>
          <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonComponentList className="flex" itemClassName="block">
              <ButtonComponent href={primaryCta.href} variant="primary">
                {primaryCta.label}
              </ButtonComponent>
            </ButtonComponentList>
            <ButtonComponentList className="flex" itemClassName="block">
              <ButtonComponent href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </ButtonComponent>
            </ButtonComponentList>
          </div>
        </RevealWrapper>
      </div>
      <DesignHeroHoverImages images={hoverImages} />
    </section>
  )
}
