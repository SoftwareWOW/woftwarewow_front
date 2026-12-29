'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'
import { useEffect, useMemo, useState } from 'react'
import ButtonComponent from '../shared/ButtonComponent'
import HeadingWithInstrument from '../shared/HeadingWithInstrument'
import SectionLabel from '../shared/SectionLabel'

const articles = [
  {
    id: 1,
    date: 'JUNE 7, 2026',
    title: 'What Is a Superagency — and Why Growing Businesses Need One in 2026',
    description:
      'Why fragmented vendors slow growth — and how an integrated partner helps you move faster with fewer blind spots.',
    thumbnail: '/images/wow/Hero/Growth/image (1).png',
    href: '/blog',
  },
  {
    id: 2,
    date: 'JUNE 7, 2026',
    title: 'How AI Personalization Improves Your Website Without Adding Complexity',
    description:
      'Practical ways to use AI for better content, smarter experiences, and stronger conversions — without rebuilding everything.',
    thumbnail: '/images/wow/Hero/Growth/image (2).png',
    href: '/blog',
  },
  {
    id: 3,
    date: 'JUNE 7, 2024',
    title: 'From Social Media to CRM: Building a Sales Funnel That Actually Converts',
    description:
      'How to connect awareness, engagement, and follow-up into one system that turns interest into revenue.',
    thumbnail: '/images/wow/Hero/Growth/image (2).png',
    href: '/blog',
  },
]

type GrowthArticle = (typeof articles)[number]

type GrowthStrategiesProps = {
  eyebrow?: string
  titleBefore?: string
  titleAccent?: string
  description?: string
  ctaLabel?: string
  ctaHref?: string
  articles?: GrowthArticle[]
}

const GrowthStrategies = ({
  eyebrow = 'Insights',
  titleBefore = 'Insights, Trends &',
  titleAccent = 'Growth Strategies',
  description = 'Practical ideas on marketing, technology, AI, and business growth — written for owners who want clarity, not jargon.',
  ctaLabel = 'View All Articles',
  ctaHref = '/blog',
  articles: articlesProp,
}: GrowthStrategiesProps) => {
  const articlesData = useMemo(() => {
    const source = articlesProp?.length ? articlesProp : articles
    const seen = new Set<string>()
    const unique: GrowthArticle[] = []

    for (const article of source) {
      const key = `${article.id}-${article.href}-${article.title}`
      if (seen.has(key)) continue
      seen.add(key)
      unique.push(article)
    }

    return unique
  }, [articlesProp])

  const [api, setApi] = useState<CarouselApi>()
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
      setSnapCount(api.scrollSnapList().length)
    }

    sync()
    api.on('select', sync)
    api.on('reInit', sync)
    return () => {
      api.off('select', sync)
      api.off('reInit', sync)
    }
  }, [api, articlesData.length])

  const handleManualNavigation = (direction: 'prev' | 'next') => {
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

  if (!articlesData.length) return null

  return (
    <section className="relative overflow-hidden bg-background px-3 transition-colors duration-300 dark:bg-background md:px-4">
      <div className="relative z-10 mx-auto max-w-[1320px]">
        <RevealWrapper>
          <SectionLabel className="mb-5">{eyebrow}</SectionLabel>
        </RevealWrapper>
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <HeadingWithInstrument
              className="max-w-[640px] font-light leading-[1.1] tracking-[-0.02em] text-[#0D0D0D] transition-colors duration-300 dark:text-[#F2F2F2]"
              before={titleBefore}
              accent={titleAccent}
            />
          </div>
          <RevealWrapper className="max-w-[420px] lg:text-right">
            <p className="text-base leading-relaxed text-[#808080] transition-colors duration-300">{description}</p>

            <div className="mt-6 flex justify-end md:mt-8">
              <ButtonComponent href={ctaHref} variant="secondary">
                {ctaLabel}
              </ButtonComponent>
            </div>
          </RevealWrapper>
        </div>

        <div
          className="relative w-full"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: 'start',
              loop: false,
              containScroll: 'trimSnaps',
            }}
            className="w-full overflow-hidden"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {articlesData.map((article, index) => (
                <CarouselItem
                  key={`${article.href}-${article.id}-${index}`}
                  className="basis-full pl-4 md:basis-1/2 md:pl-6 lg:basis-1/3"
                >
                  <RevealWrapper>
                    <Link
                      href={article.href}
                      aria-label={`Read article: ${article.title}`}
                      className="group relative block aspect-[320/420] w-full overflow-hidden rounded-radius-md"
                    >
                      <Image
                        src={article.thumbnail}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-all duration-500 group-hover:rotate-3 group-hover:scale-125"
                      />

                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                      />

                      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:p-5">
                        {article.date ? (
                          <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-white backdrop-blur-sm">
                            {article.date}
                          </span>
                        ) : null}

                        <h3 className="line-clamp-3 text-[18px] font-normal leading-snug tracking-[-0.02em] text-white sm:text-[20px] lg:text-[22px]">
                          {article.title}
                        </h3>
                      </div>
                    </Link>
                  </RevealWrapper>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {snapCount > 1 && (
            <div className="relative z-20 mt-8 flex items-center justify-start gap-3 md:mt-10">
              <button
                type="button"
                onClick={() => handleManualNavigation('prev')}
                aria-label="Previous article"
                className="hidden size-10 shrink-0 items-center justify-center rounded-radius-sm bg-primary text-white transition-colors duration-300 hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:flex"
              >
                <ChevronLeft className="size-5" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => handleManualNavigation('next')}
                aria-label="Next article"
                className="hidden size-10 shrink-0 items-center justify-center rounded-radius-sm bg-primary text-white transition-colors duration-300 hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:flex"
              >
                <ChevronRight className="size-5" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default GrowthStrategies
