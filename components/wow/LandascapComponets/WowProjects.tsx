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
import { useEffect, useMemo, useState } from 'react'
import ButtonComponent, { ButtonComponentList } from '../shared/ButtonComponent'
import HeadingWithInstrument from '../shared/HeadingWithInstrument'
import SectionLabel from '../shared/SectionLabel'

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

function withFallbackThumbnail(projects: WowProjectItem[]): WowProjectItem[] {
  return projects.map((project, index) => {
    if (isAllowedNextImageSrc(project.thumbnail)) return project
    const fallback = wowProjects[index % wowProjects.length]
    return { ...project, thumbnail: fallback.thumbnail, alt: project.alt || fallback.alt }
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
      isActive ? 'bg-[#8b7cff]' : 'bg-black/25 dark:bg-[#E8E8E8]/40'
    }`}
  />
)

const WowProjects = ({ projects: projectsProp }: WowProjectsProps) => {
  const projectsData = useMemo(() => {
    const source = projectsProp?.length ? projectsProp : wowProjects
    const seen = new Set<string>()
    const unique: WowProjectItem[] = []

    for (const project of withFallbackThumbnail(source)) {
      const key = project.href || `${project.id}-${project.title}`
      if (seen.has(key)) continue
      seen.add(key)
      unique.push(project)
    }

    return unique
  }, [projectsProp])

  const [api, setApi] = useState<CarouselApi>()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const canLoop = projectsData.length > 3

  useEffect(() => {
    if (!api || !isAutoPlay || projectsData.length <= 1) return
    const interval = setInterval(() => {
      if (!api.canScrollNext()) {
        if (canLoop) api.scrollTo(0)
        return
      }
      api.scrollNext()
    }, 4000)
    return () => clearInterval(interval)
  }, [api, isAutoPlay, projectsData.length, canLoop])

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
  }, [api, projectsData.length])

  const handleManualNavigation = (direction: 'prev' | 'next') => {
    if (!api) return
    setIsAutoPlay(false)
    if (direction === 'next') {
      if (api.canScrollNext()) api.scrollNext()
      else if (canLoop) api.scrollTo(0)
    } else {
      if (api.canScrollPrev()) api.scrollPrev()
      else if (canLoop) api.scrollTo(projectsData.length - 1)
    }
    setTimeout(() => setIsAutoPlay(true), 5000)
  }

  if (!projectsData.length) return null

  return (
    <section className="relative overflow-hidden bg-background px-3 pb-14 pt-14 transition-colors duration-300 dark:bg-background md:px-4 md:pb-16 md:pt-16 lg:pb-[88px] lg:pt-[88px] xl:pb-[100px] xl:pt-[100px]">
      <div className="absolute inset-0 opacity-0 dark:opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, color-mix(in srgb, currentColor 5%, transparent) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, color-mix(in srgb, #ffffff 0%, rgba(0,0,0,0.05)) 100%)',
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-8 h-56 w-[min(90%,720px)] -translate-x-1/2 rounded-full opacity-60 blur-3xl dark:opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(139,124,255,0.35) 0%, rgba(183,148,244,0.2) 40%, rgba(244,168,184,0.15) 65%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-col items-start justify-center gap-4 gap-x-10 md:mb-16 md:flex-row lg:mb-24 lg:justify-start">
          <div className="flex-1 md:self-start">
            <RevealWrapper>
              <SectionLabel className="mb-3">Case Studies</SectionLabel>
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
                See how businesses use technology, marketing, AI, and integrated growth systems to solve problems and
                drive measurable outcomes.
              </p>
            </TextAppearAnimation>
            <RevealWrapper className="mt-5 flex justify-start max-md:w-full md:mt-10 md:justify-end">
              <ButtonComponentList>
                <ButtonComponent href="/case-studies" variant="white">
                  View All Case Studies
                </ButtonComponent>
              </ButtonComponentList>
            </RevealWrapper>
          </div>
        </div>

        <div
          className="relative w-full px-11 sm:px-12 md:px-14 lg:px-16"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: false,
            }}
            className="w-full overflow-hidden"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {projectsData.map((project, index) => {
                const isFeatured = index === currentIndex

                return (
                  <CarouselItem
                    key={`${project.href}-${index}`}
                    className="basis-full pl-4 md:basis-1/2 md:pl-6 lg:basis-1/3"
                  >
                    <RevealWrapper className="group mx-auto flex h-full w-full flex-col rounded-radius-sm border border-[#1515151A] bg-background p-4 transition-colors duration-300 dark:border-[#EDF0F51A] sm:p-5">
                      <Link href={project.href} className="mb-5 block overflow-hidden rounded-radius-sm xl:mb-6">
                        <figure className="overflow-hidden rounded-radius-sm xl:aspect-[370/280]">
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

                      <div className="flex flex-1 flex-col">
                        <Link href={project.href}>
                          <h3 className="text-[22px] font-normal leading-tight tracking-tight text-[#0D0D0D] transition-colors duration-300 group-hover:text-[#8b7cff] dark:text-[#F2F2F2] dark:group-hover:text-[#b794f4] md:text-[24px] lg:text-[27px]">
                            {project.title}
                          </h3>
                        </Link>

                        <p className="mb-5 mt-3 line-clamp-2 text-base font-normal leading-[1.4] tracking-[0.4px] text-[#808080] md:mb-8 md:mt-4 md:text-lg">
                          {project.description}
                        </p>

                        <div className="mt-auto">
                          <ButtonComponent href={project.href} variant={isFeatured ? 'primary' : 'white'}>
                            Read More
                          </ButtonComponent>
                        </div>
                      </div>
                    </RevealWrapper>
                  </CarouselItem>
                )
              })}
            </CarouselContent>

            {projectsData.length > 1 && (
              <div className="relative z-20 mt-10 flex justify-center md:mt-12">
                <div className="flex items-center gap-1">
                  {projectsData.map((project, index) => (
                    <CarouselDot
                      key={`${project.href}-dot-${index}`}
                      isActive={index === currentIndex}
                      onClick={() => {
                        if (!api) return
                        setIsAutoPlay(false)
                        api.scrollTo(index)
                        setTimeout(() => setIsAutoPlay(true), 5000)
                      }}
                      ariaLabel={`Go to case study ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </Carousel>

          {projectsData.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => handleManualNavigation('prev')}
                aria-label="Previous case study"
                className="absolute left-0 top-[28%] z-20 flex size-9 shrink-0 items-center justify-center rounded-radius-sm border border-[#1515151A] bg-background text-[#0D0D0D] shadow-sm transition-colors duration-300 hover:border-primary hover:text-primary dark:border-[#EDF0F51A] dark:bg-dark dark:text-[#F2F2F2] dark:hover:border-[#b794f4] dark:hover:text-[#b794f4] sm:size-10"
              >
                <ChevronLeft className="size-5" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => handleManualNavigation('next')}
                aria-label="Next case study"
                className="absolute right-0 top-[28%] z-20 flex size-9 shrink-0 items-center justify-center rounded-radius-sm border border-[#1515151A] bg-background text-[#0D0D0D] shadow-sm transition-colors duration-300 hover:border-primary hover:text-primary dark:border-[#EDF0F51A] dark:bg-dark dark:text-[#F2F2F2] dark:hover:border-[#b794f4] dark:hover:text-[#b794f4] sm:size-10"
              >
                <ChevronRight className="size-5" strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default WowProjects
