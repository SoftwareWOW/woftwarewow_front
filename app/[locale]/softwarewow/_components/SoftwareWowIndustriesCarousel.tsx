'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { resolveLandingImage } from '@/lib/strapi/division-landing/resolve-landing-image'
import { useDivisionLandingImages } from '@/lib/strapi/division-landing/DivisionLandingImageContext'
import { LANDING_SECTION_KEYS } from '@/lib/strapi/division-landing/division-landing-image-manifest'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'
import { useEffect, useState } from 'react'
import { SOFTWAREWOW_INDUSTRIES, SOFTWAREWOW_SECTION_SHELL } from './softwarewow-content'
import type { LocalizedSoftwareWowContent } from './localize-softwarewow-content'

type IndustrySlide = LocalizedSoftwareWowContent['industries']['slides'][number]

type SoftwareWowIndustriesCarouselProps = {
  content?: LocalizedSoftwareWowContent['industries']
  slides?: readonly IndustrySlide[]
}

const glassNavButtonClass =
  'absolute top-[42%] z-20 flex size-10 -translate-y-1/2 items-center justify-center rounded-radius-sm border border-white/50 bg-white/25 text-[#0D0D0D] backdrop-blur-md transition-colors duration-300 hover:bg-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 dark:border-white/20 dark:bg-white/10 dark:text-[#F2F2F2] dark:hover:bg-white/20 sm:size-12 md:size-14'

export default function SoftwareWowIndustriesCarousel({
  content = SOFTWAREWOW_INDUSTRIES,
  slides: slidesFromCms,
}: SoftwareWowIndustriesCarouselProps) {
  const imageMap = useDivisionLandingImages()
  const useCmsSlides = Boolean(slidesFromCms)
  const slides = slidesFromCms ?? content.slides
  const [api, setApi] = useState<CarouselApi>()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!api) return

    const onSelect = () => {
      setCurrentIndex(api.selectedScrollSnap())
    }

    onSelect()
    api.on('select', onSelect)
    api.on('reInit', onSelect)

    return () => {
      api.off('select', onSelect)
      api.off('reInit', onSelect)
    }
  }, [api])

  useEffect(() => {
    if (!api || !isAutoPlay || slides.length <= 1) return

    const interval = window.setInterval(() => {
      api.scrollNext()
    }, 4000)

    return () => {
      window.clearInterval(interval)
    }
  }, [api, isAutoPlay, slides.length])

  return (
    <section className={SOFTWAREWOW_SECTION_SHELL}>
      <div className="container">
        <div className="mb-10 text-center md:mb-16">
          <RevealWrapper className="reveal-me mb-3 flex justify-center">
            <SectionLabel>{content.eyebrow}</SectionLabel>
          </RevealWrapper>
          <TextAppearAnimation>
            <h2 className="text-appear mb-4">
              {content.titleBefore} <InstrumentText>{content.titleAccent}</InstrumentText>
            </h2>
          </TextAppearAnimation>
          <TextAppearAnimation>
            <p className="text-appear mx-auto max-w-2xl text-[#808080]">{content.description}</p>
          </TextAppearAnimation>
        </div>
      </div>

      <div className="relative overflow-hidden pt-6 pb-16 md:pt-8 md:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 55%, color-mix(in srgb, #615cce 28%, transparent) 0%, transparent 70%)',
          }}
        />

        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: 'center',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-0 sm:-ml-6">
              {slides.map((slide, index) => {
                const isActive = index === currentIndex

                return (
                  <CarouselItem
                    key={slide.title}
                    className="basis-full pl-0 sm:basis-[340px] sm:pl-6 md:basis-[380px] lg:basis-[400px]"
                  >
                    <div
                      className={`mx-auto w-full max-w-[340px] overflow-visible transition-[transform,opacity] duration-500 ease-out sm:max-w-none ${
                        isActive
                          ? 'scale-100 opacity-100'
                          : 'scale-100 opacity-0 sm:scale-[0.88] sm:opacity-70'
                      }`}
                    >
                      <Link href={slide.href} className="group block">
                        <article className="relative w-full overflow-visible pb-14 sm:pb-16">
                          <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-radius-md [clip-path:inset(0_round_var(--radius-md))]">
                            <Image
                              src={
                                useCmsSlides
                                  ? slide.image
                                  : resolveLandingImage(
                                      imageMap,
                                      LANDING_SECTION_KEYS.softwareWow.industries,
                                      index,
                                      slide.image,
                                    )
                              }
                              alt={slide.title}
                              fill
                              className="rounded-radius-md object-cover"
                              sizes="(max-width: 639px) 90vw, (max-width: 768px) 340px, 400px"
                            />
                          </figure>

                          <div className="absolute inset-x-4 bottom-0 translate-y-[4%] rounded-radius-md bg-[#1a1a1a] px-5 py-5 sm:inset-x-5 sm:px-6 sm:py-6">
                            <h5 className="text-lg font-light leading-snug text-[#F2F2F2] sm:text-xl">
                              {slide.title}
                            </h5>
                            <div className="mt-2 flex items-end gap-3 sm:mt-3 sm:gap-4">
                              <p className="min-w-0 flex-1 text-sm leading-relaxed text-[#F2F2F2]/70 sm:text-[15px]">
                                {slide.description}
                              </p>
                              <figure className="relative size-10 shrink-0 overflow-hidden rounded-radius-sm bg-primary sm:size-11">
                                <ArrowUpRight
                                  aria-hidden
                                  className="absolute left-1/2 top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 !stroke-white !text-white opacity-100 transition-all duration-500 group-hover:-translate-y-10 group-hover:translate-x-7 group-hover:opacity-0"
                                  strokeWidth={2}
                                />
                                <ArrowUpRight
                                  aria-hidden
                                  className="absolute size-6 -translate-x-3 translate-y-8 !stroke-white !text-white opacity-0 transition-all duration-500 group-hover:translate-x-[13px] group-hover:translate-y-[10px] group-hover:opacity-100"
                                  strokeWidth={2}
                                />
                              </figure>
                            </div>
                          </div>
                        </article>
                      </Link>
                    </div>
                  </CarouselItem>
                )
              })}
            </CarouselContent>
          </Carousel>

          {slides.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous industry"
                onClick={() => api?.scrollPrev()}
                className={`${glassNavButtonClass} left-3 md:left-6 lg:left-10`}
              >
                <ChevronLeft className="size-5 sm:size-6" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                aria-label="Next industry"
                onClick={() => api?.scrollNext()}
                className={`${glassNavButtonClass} right-3 md:right-6 lg:right-10`}
              >
                <ChevronRight className="size-5 sm:size-6" strokeWidth={1.75} />
              </button>
            </>
          ) : null}
        </div>

        <div className="relative z-10 mt-6 flex justify-center gap-2 md:mt-8">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              onClick={() => api?.scrollTo(index)}
              className={`h-1 w-8 rounded-radius-sm transition-colors duration-300 ${
                index === currentIndex ? 'bg-primary' : 'bg-secondary/25 dark:bg-backgroundBody/25'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
