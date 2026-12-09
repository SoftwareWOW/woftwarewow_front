
'use client'
import AmbientGlow from '@/components/shared/AmbientGlow'
import RevealWrapper from '@/components/animation/RevealWrapper'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useDivisionLandingImages } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import { resolveLandingImageList } from '@/lib/strapi/division-landing/resolve-landing-image'
import DesignHeroHoverImages from './DesignHeroHoverImages'
import { DESIGN_HERO } from './design-content'
import type { LocalizedDesignContent } from './localize-design-content'

type DesignHeroImage = { src: string; alt: string }

type DesignHeroProps = {
  content?: LocalizedDesignContent['hero']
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
  content = DESIGN_HERO,
  badgeTitle = content.badgeTitle,
  title = content.title,
  italicTitle = content.italicTitle,
  description = content.description,
  primaryCta = content.primaryCta,
  secondaryCta = content.secondaryCta,
  images,
  headingId = 'wow-design-heading',
  useStaticImages = false,
}: DesignHeroProps = {}) {
  const imageMap = useDivisionLandingImages()
  const sourceImages = images?.length ? images : content.images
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
        <AmbientGlow />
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
