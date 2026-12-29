
'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import { useLandingImage } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import Image from 'next/image'

import { SOFTWAREWOW_HERO } from '@/app/[locale]/softwarewow/_components/softwarewow-content'
import type { LocalizedSoftwareWowContent } from '@/app/[locale]/softwarewow/_components/localize-softwarewow-content'

const HERO_IMAGE = '/images/wow/hero-banner.jpg'

const notchGradient = (color: string) =>
  `radial-gradient(circle at 100% 100%, transparent calc(var(--radius-md, 20px) - 0.5px), ${color} calc(var(--radius-md, 20px) + 1px))`

type SoftwareWowHeroProps = {
  content?: LocalizedSoftwareWowContent['hero']
}

export default function SoftwareWowHero({ content = SOFTWAREWOW_HERO }: SoftwareWowHeroProps) {
  const HERO_IMAGE_ALT = content.imageAlt
  const HERO_TITLE = content.title
  const HERO_TITLE_HIGHLIGHT = content.titleHighlight
  const HERO_DESCRIPTION = content.description
  const heroSrc = useLandingImage(LANDING_SECTION_KEYS.softwareWow.hero, 0, HERO_IMAGE)
  const panelBg = 'bg-backgroundBody dark:bg-dark'
  const notchLight = '#ededed'
  const notchDark = '#171717'

  return (
    <section className="softwarewow-ecosystem relative overflow-x-clip bg-backgroundBody pt-10 transition-colors duration-300 dark:bg-dark sm:pt-10 md:pt-12 lg:overflow-visible lg:pt-14">
      <div className="container relative">
        <div className={`softwarewow-hero__outer-frame ${panelBg}`}>
          {/* Mobile heading */}
          {/* Phone copy of the heading below. A div, so the page keeps one H1. */}
          <div role="heading" aria-level={1} className="softwarewow-hero-title px-[clamp(1rem,3.428571429vw,1.5rem)] pb-3 pt-[clamp(1rem,3.428571429vw,1.5rem)] font-light text-secondary md:hidden dark:text-backgroundBody">
            <TextAppearAnimation>
              {HERO_TITLE}
            </TextAppearAnimation>
          </div>

          {/* Hero image and text */}
          <div className="softwarewow-hero__stage relative">
            <div className="softwarewow-hero__image-layer">
              <div className="softwarewow-hero__image-frame">
                <Image
                  src={heroSrc}
                  alt={HERO_IMAGE_ALT}
                  fill
                  priority
                  className="softwarewow-hero__image object-cover object-[72%_center] md:object-right"
                  sizes="(max-width: 1320px) 100vw, 1320px"
                />
              </div>
            </div>

            {/* Mobile Perfect label and inverse corners */}
            <div className="softwarewow-hero__mobile-row">
              <div className="softwarewow-hero__mobile-perfect">
                <span className="softwarewow-hero-title block font-instrument italic !bg-none bg-clip-border !text-secondary dark:!text-backgroundBody">
                  {HERO_TITLE_HIGHLIGHT}
                </span>
              </div>
            </div>

            {/* Desktop bento text panel */}
            <div className="softwarewow-hero__text-wrap relative z-10 hidden md:block">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[calc(var(--radius-md,20px)*-1)] top-0 z-[3] size-[var(--radius-md,20px)] dark:hidden"
                style={{ background: notchGradient(notchLight) }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[calc(var(--radius-md,20px)*-1)] top-0 z-[3] hidden size-[var(--radius-md,20px)] dark:block"
                style={{ background: notchGradient(notchDark) }}
              />

              <div
                className={`softwarewow-hero__text-panel relative z-[1] rounded-br-[var(--radius-md,20px)] ${panelBg}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[calc(var(--radius-md,20px)*-1)] left-0 z-[3] size-[var(--radius-md,20px)] dark:hidden"
                  style={{ background: notchGradient(notchLight) }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[calc(var(--radius-md,20px)*-1)] left-0 z-[3] hidden size-[var(--radius-md,20px)] dark:block"
                  style={{ background: notchGradient(notchDark) }}
                />

                <TextAppearAnimation>
                  <h1 className="softwarewow-hero-title font-light text-secondary dark:text-backgroundBody">
                    {HERO_TITLE}{' '}
                    <InstrumentText className="font-instrument italic [font-size:inherit] [line-height:inherit]">
                      {HERO_TITLE_HIGHLIGHT}
                    </InstrumentText>
                  </h1>
                </TextAppearAnimation>

                <p className="softwarewow-hero-description softwarewow-hero__description text-[#4B5563] dark:text-[#808080]">
                  {HERO_DESCRIPTION}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile description */}
          <RevealWrapper className="px-[clamp(1rem,3.428571429vw,1.5rem)] pb-[clamp(1rem,3.428571429vw,1.5rem)] pt-4 md:hidden">
            <p className="softwarewow-hero-description softwarewow-hero__description text-[#4B5563] dark:text-[#808080]">
              {HERO_DESCRIPTION}
            </p>
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
