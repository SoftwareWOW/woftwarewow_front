'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import { isAllowedNextImageSrc } from '@/lib/strapi/client'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import {
  type CSSProperties,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react'
import ButtonComponent, {
  ButtonComponentList,
} from '../shared/ButtonComponent'
import HeadingWithInstrument from '../shared/HeadingWithInstrument'
import SectionLabel from '../shared/SectionLabel'

const PROJECTS_GLASS_RING_LEFT = '/images/wow/faq/glassyicon2.png'
const PROJECTS_GLASS_RING_RIGHT = '/images/wow/faq/glassyicon3.png'

type WowProjectItem = {
  id: number
  title: string
  description: string
  thumbnail: string
  alt: string
  href: string
  thumbnailWidth?: number
  thumbnailHeight?: number
}

const wowProjects: WowProjectItem[] = [
  {
    id: 1,
    title: 'Healthcare Practice Digital Transformation',
    description:
      'A unified website, patient portal, and marketing system that increased appointment bookings by 47% in six months.',
    thumbnail: '/images/wow/Hero/project/Rectangle 10101 (1).png',
    alt: 'Healthcare digital transformation project by WOW Superagency',
    href: '/case-studies/healthcare-digital-transformation',
  },
  {
    id: 2,
    title: 'Construction Brand & Web Overhaul',
    description:
      'Complete rebrand, high-performance website, and lead-generation funnel for a regional construction firm expanding into new markets.',
    thumbnail: '/images/wow/Hero/project/Worls Card (1).png',
    alt: 'Construction brand and website project by WOW Superagency',
    href: '/case-studies/construction-brand-overhaul',
  },
  {
    id: 3,
    title: 'Legal Firm AI Workflow Automation',
    description:
      'Custom AI tools and intake automation that cut manual document processing time by 60% while improving client response speed.',
    thumbnail: '/images/wow/Hero/project/Rectangle 40115 (2).png',
    alt: 'Legal firm AI automation project by WOW Superagency',
    href: '/case-studies/legal-ai-automation',
  },
  {
    id: 4,
    title: 'Hospitality Booking Platform',
    description:
      'End-to-end booking software, secure hosting, and conversion-focused design for a boutique hotel group across three locations.',
    thumbnail: '/images/wow/Hero/project/Rectangle40115(1).png',
    alt: 'Hospitality booking platform project by WOW Superagency',
    href: '/case-studies/hospitality-booking-platform',
  },
  {
    id: 5,
    title: 'Retail eCommerce Growth Campaign',
    description:
      'Integrated social, paid media, and email strategy that doubled online revenue for an independent retailer in one holiday season.',
    thumbnail: '/images/wow/Hero/project/Rectangle 10101 (1).png',
    alt: 'Retail eCommerce growth campaign by WOW Superagency',
    href: '/case-studies/retail-ecommerce-growth',
  },
  {
    id: 6,
    title: 'Professional Services Growth Hub',
    description:
      'WOW Hub deployment with CRM integration, team training, and accelerated lead nurturing for a multi-office advisory firm.',
    thumbnail: '/images/wow/Hero/project/Worls Card (1).png',
    alt: 'Professional services growth hub project by WOW Superagency',
    href: '/case-studies/professional-services-hub',
  },
]

type WowProjectsProps = {
  projects?: WowProjectItem[]
}

function withFallbackThumbnail(
  projects: WowProjectItem[]
): WowProjectItem[] {
  return projects.map((project, index) => {
    if (isAllowedNextImageSrc(project.thumbnail)) return project

    const fallback = wowProjects[index % wowProjects.length]

    return {
      ...project,
      thumbnail: fallback.thumbnail,
      alt: project.alt || fallback.alt,
    }
  })
}

const CarouselDot = ({
  isActive,
  onClick,
  ariaLabel,
}: {
  isActive: boolean
  onClick: () => void
  ariaLabel: string
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={ariaLabel}
    aria-current={isActive}
    className={`h-[2px] w-[10px] shrink-0 rounded-none border-0 p-0 transition-colors duration-300 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b7cff]/40 ${
      isActive
        ? 'bg-[#8b7cff]'
        : 'bg-black/25 dark:bg-[#E8E8E8]/40'
    }`}
  />
)

const WowProjects = ({
  projects: projectsProp,
}: WowProjectsProps) => {
  // Unique SVG filter ID for the glassy images
  const glassFilterId = `wow-project-glass-${useId().replace(
    /[^a-zA-Z0-9_-]/g,
    ''
  )}`

  const projectsData = useMemo(() => {
    const source = projectsProp?.length
      ? projectsProp
      : wowProjects

    const seen = new Set<string>()
    const unique: WowProjectItem[] = []

    for (const project of withFallbackThumbnail(source)) {
      const key =
        project.href || `${project.id}-${project.title}`

      if (seen.has(key)) continue

      seen.add(key)
      unique.push(project)
    }

    return unique
  }, [projectsProp])

  const [api, setApi] = useState<CarouselApi>()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [snapCount, setSnapCount] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!api || !isAutoPlay || snapCount <= 1) return

    const interval = setInterval(() => {
      if (api.canScrollNext()) api.scrollNext()
      else api.scrollTo(0)
    }, 4000)

    return () => clearInterval(interval)
  }, [api, isAutoPlay, snapCount])

  useEffect(() => {
    if (!api) return

    const sync = () => {
      setCurrentIndex(api.selectedScrollSnap())
      setSnapCount(api.scrollSnapList().length)
    }

    sync()

    api.on('select', sync)
    api.on('reInit', sync)

    return () => {
      api.off('select', sync)
      api.off('reInit', sync)
    }
  }, [api, projectsData.length])

  const handleManualNavigation = (
    direction: 'prev' | 'next'
  ) => {
    if (!api) return

    setIsAutoPlay(false)

    if (direction === 'next') {
      if (api.canScrollNext()) api.scrollNext()
      else api.scrollTo(0)
    } else if (api.canScrollPrev()) {
      api.scrollPrev()
    } else {
      api.scrollTo(Math.max(snapCount - 1, 0))
    }

    setTimeout(() => setIsAutoPlay(true), 5000)
  }

  if (!projectsData.length) return null

  return (
    <section className="relative overflow-hidden bg-background px-3 transition-colors duration-300 dark:bg-background md:px-4">
      <div className="relative z-10 mx-auto max-w-[1320px]">

        {/* Section Heading */}
        <div className="relative z-10 mb-10 flex flex-col items-start justify-center gap-4 gap-x-10 md:mb-16 md:flex-row lg:mb-24 lg:justify-start">
          <div className="flex-1 md:self-start">
            <RevealWrapper>
              <SectionLabel className="mb-3">
                Case Studies
              </SectionLabel>
            </RevealWrapper>

            <HeadingWithInstrument
              className="text-[#0D0D0D] dark:text-[#F2F2F2] lg:text-[70px]"
              before={
                <>
                  Real Challenges.
                  <br />
                </>
              }
              accent="Real Solutions."
            />
          </div>

          <div className="flex-1 md:self-end">
            <TextAppearAnimation>
              <p className="max-w-lg text-[#808080] md:place-self-end md:text-right">
                See how businesses use technology, marketing,
                AI, and integrated growth systems to solve
                problems and drive measurable outcomes.
              </p>
            </TextAppearAnimation>

            <RevealWrapper className="mt-5 flex justify-start max-md:w-full md:mt-10 md:justify-end">
              <ButtonComponentList>
                <ButtonComponent
                  href="/case-studies"
                  variant="white"
                >
                  View All Case Studies
                </ButtonComponent>
              </ButtonComponentList>
            </RevealWrapper>
          </div>
        </div>

        {/* Projects Container */}
        <div
          className="relative w-full"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >

          {/* Glassy Image Black Background Removal Filter */}
          <svg
            aria-hidden="true"
            width="0"
            height="0"
            className="pointer-events-none absolute"
          >
            <defs>
              <filter
                id={glassFilterId}
                colorInterpolationFilters="sRGB"
              >
                <feColorMatrix
                  type="matrix"
                  values="
                    0.78 0    0    0 0
                    0    0.78 0    0 0
                    0    0    0.78 0 0
                    0.8  0.8  0.8  0 0
                  "
                />

                <feComposite
                  in2="SourceGraphic"
                  operator="in"
                />
              </filter>
            </defs>
          </svg>

          {/* Decorative Glassy Ring — Left */}
          <div
            aria-hidden="true"
            style={
              {
                '--wow-glass-filter': `url(#${glassFilterId})`,
              } as CSSProperties
            }
            className="
              pointer-events-none
              absolute
              -left-10
              top-0
              z-0
              w-[100px]
              -translate-y-1/3
              select-none
              [filter:var(--wow-glass-filter)]

              sm:-left-14
              sm:w-[150px]

              md:-left-20
              md:w-[190px]

              lg:-left-24
              lg:w-[240px]

              xl:-left-32
              xl:w-[280px]

              dark:[filter:var(--wow-glass-filter)_brightness(1.28)]
            "
          >
            <Image
              src={PROJECTS_GLASS_RING_LEFT}
              alt=""
              width={440}
              height={440}
              sizes="(max-width: 639px) 100px, (max-width: 767px) 150px, (max-width: 1023px) 190px, (max-width: 1279px) 240px, 280px"
              className="
                h-auto
                w-full
                origin-center
                animate-faq-glass-float
                object-contain
                will-change-transform
              "
              priority={false}
            />
          </div>

          {/* Decorative Glassy Ring — Right */}
          <div
            aria-hidden="true"
            style={
              {
                '--wow-glass-filter': `url(#${glassFilterId})`,
              } as CSSProperties
            }
            className="
              pointer-events-none
              absolute
              -right-8
              -top-8
              z-0
              w-[95px]
              -translate-y-1/3
              select-none
              [filter:var(--wow-glass-filter)]

              sm:-right-12
              sm:w-[140px]

              md:-right-14
              md:-top-12
              md:w-[180px]

              lg:-right-16
              lg:w-[220px]

              xl:-right-20
              xl:w-[260px]

              dark:[filter:var(--wow-glass-filter)_brightness(1.28)]
            "
          >
            <Image
              src={PROJECTS_GLASS_RING_RIGHT}
              alt=""
              width={380}
              height={380}
              sizes="(max-width: 639px) 95px, (max-width: 767px) 140px, (max-width: 1023px) 180px, (max-width: 1279px) 220px, 260px"
              className="
                h-auto
                w-full
                origin-center
                animate-faq-glass-float-alt
                object-contain
                will-change-transform
              "
              priority={false}
            />
          </div>

          {/* Projects Carousel */}
          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: false,
              containScroll: 'trimSnaps',
            }}
            className="relative z-10 w-full overflow-hidden"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {projectsData.map((project, index) => {
                const isFeatured = index === currentIndex

                return (
                  <CarouselItem
                    key={`${project.href}-${index}`}
                    className="basis-full pl-4 md:basis-1/2 md:pl-6 lg:basis-1/3"
                  >
                    <RevealWrapper className="group mx-auto flex h-full w-full flex-col rounded-radius-md border border-[#1515151A] bg-background p-4 transition-colors duration-300 dark:border-[#EDF0F51A] sm:p-5">

                      <Link
                        href={project.href}
                        className="mb-5 block w-full overflow-hidden rounded-radius-md xl:mb-6"
                      >
                        <figure className="aspect-[370/280] w-full overflow-hidden rounded-radius-md">
                          <Image
                            width={project.thumbnailWidth ?? 420}
                            height={project.thumbnailHeight ?? 320}
                            src={project.thumbnail}
                            alt={project.alt}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="h-full w-full object-cover transition-all duration-500 group-hover:scale-125"
                          />
                        </figure>
                      </Link>

                      <div className="flex flex-col lg:flex-1">
                        <Link href={project.href}>
                          <h3 className="text-[22px] font-normal leading-tight tracking-tight text-[#0D0D0D] transition-colors duration-300 group-hover:text-[#8b7cff] dark:text-[#F2F2F2] dark:group-hover:text-[#b794f4] md:text-[24px] lg:text-[27px]">
                            {project.title}
                          </h3>
                        </Link>

                        <p className="mb-5 mt-3 line-clamp-2 text-base font-normal leading-[1.4] tracking-[0.4px] text-[#808080] md:mt-4 md:text-lg lg:mb-8">
                          {project.description}
                        </p>

                        <div className="lg:mt-auto">
                          <ButtonComponent
                            href={project.href}
                            variant={
                              isFeatured ? 'primary' : 'white'
                            }
                          >
                            Read More
                          </ButtonComponent>
                        </div>
                      </div>

                    </RevealWrapper>
                  </CarouselItem>
                )
              })}
            </CarouselContent>
          </Carousel>

          {/* Carousel Navigation */}
          {snapCount > 1 && (
            <div className="relative z-20 mt-10 flex items-center justify-center gap-3 md:mt-12">

              <button
                type="button"
                onClick={() => handleManualNavigation('prev')}
                aria-label="Previous case study"
                className="hidden size-10 shrink-0 items-center justify-center rounded-radius-sm border border-[#1515151A] bg-backgroundBody text-[#0D0D0D] transition-colors duration-300 hover:border-primary hover:text-primary dark:border-[#EDF0F51A] dark:bg-dark dark:text-[#F2F2F2] dark:hover:border-[#b794f4] dark:hover:text-[#b794f4] lg:flex"
              >
                <ChevronLeft
                  className="size-5"
                  strokeWidth={1.5}
                />
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: snapCount }).map(
                  (_, index) => (
                    <CarouselDot
                      key={`snap-dot-${index}`}
                      isActive={index === currentIndex}
                      onClick={() => {
                        if (!api) return

                        setIsAutoPlay(false)
                        api.scrollTo(index)

                        setTimeout(
                          () => setIsAutoPlay(true),
                          5000
                        )
                      }}
                      ariaLabel={`Go to page ${index + 1}`}
                    />
                  )
                )}
              </div>

              <button
                type="button"
                onClick={() => handleManualNavigation('next')}
                aria-label="Next case study"
                className="hidden size-10 shrink-0 items-center justify-center rounded-radius-sm border border-[#1515151A] bg-backgroundBody text-[#0D0D0D] transition-colors duration-300 hover:border-primary hover:text-primary dark:border-[#EDF0F51A] dark:bg-dark dark:text-[#F2F2F2] dark:hover:border-[#b794f4] dark:hover:text-[#b794f4] lg:flex"
              >
                <ChevronRight
                  className="size-5"
                  strokeWidth={1.5}
                />
              </button>

            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default WowProjects