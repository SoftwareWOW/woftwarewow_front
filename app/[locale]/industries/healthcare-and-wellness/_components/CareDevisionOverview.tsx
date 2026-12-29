'use client'

import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import RevealWrapper from '@/components/animation/RevealWrapper'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { cn } from '@/lib/utils'
import useHorizontalScroll from '@/hooks/useHorizontalScroll'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CmsTechnologiesSection } from '@/lib/strapi/mappers/page-sections'
import { mergeFeatureItems, mergeSectionHeader } from '@/lib/strapi/cms-section-props'

const DIVISION_BG_BASE = '/images/wow/Hero/devision'

/** Viewport X ratio used to pick the focused card (left side, first card on entry). */
const FOCUS_X_RATIO = 0.22

const DEFAULT_DIVISIONS = [
  {
    id: 1,
    title: 'Digital Experiences',
    description: 'Modern, accessible websites built around trust and usability.',
    bgImage: `${DIVISION_BG_BASE}/Website 1.jpg`,
    href: '/websites',
  },
  {
    id: 2,
    title: 'Visibility & Growth',
    description: 'SEO, content, advertising, and audience acquisition.',
    bgImage: `${DIVISION_BG_BASE}/Image-copy-scaled.jpeg`,
    href: '/marketing',
  },
  {
    id: 3,
    title: 'Brand & Creative',
    description: 'Professional identities and communication materials.',
    bgImage: `${DIVISION_BG_BASE}/Design 1.jpg`,
    href: '/design',
  },
  {
    id: 4,
    title: 'AI & Automation',
    description: 'Smarter workflows, assistants, automation, and business insights.',
    bgImage: `${DIVISION_BG_BASE}/Intelligence.jpg`,
    href: '/intelligence',
  },
  {
    id: 5,
    title: 'Custom Technology',
    description: 'Custom platforms, integrations, apps, dashboards, and internal systems.',
    bgImage: `${DIVISION_BG_BASE}/Mockup 2 Dark.png`,
    href: '/software',
  },
  {
    id: 6,
    title: 'Infrastructure & Hosting',
    description: 'Reliable hosting, domains, email, and digital infrastructure.',
    bgImage: `${DIVISION_BG_BASE}/Server.jpg`,
    href: '/host',
  },
]

/** Layout: homepage DevisionOverview — horizontal-scroll capability cards. */
type CareDevisionOverviewProps = Partial<CmsTechnologiesSection>

const CareDevisionOverview = ({
  eyebrow = 'Divisions Overview',
  title = '',
  accentTitle = '',
  description,
  items,
}: CareDevisionOverviewProps = {}) => {
  const header = mergeSectionHeader({ eyebrow, title, accentTitle, description }, { eyebrow, title, accentTitle, description })
  const mergedItems = mergeFeatureItems(DEFAULT_DIVISIONS, items)


  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [activeCardId, setActiveCardId] = useState<number>(1)
  const cardRefs = useRef<Record<number, HTMLElement | null>>({})
  const scrollUpdateRef = useRef<() => void>(() => {})
  const lastScrollProgressRef = useRef<number | null>(null)
  const isScrollAnimatingRef = useRef(false)
  const scrollIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const { contentRef, triggerRef } = useHorizontalScroll({
    extraScroll: 80,
    minWidth: 0,
    firstItemFocusRatio: FOCUS_X_RATIO,
    lastItemFocusRatio: FOCUS_X_RATIO,
    onUpdate: (progress, scrollTrigger) => {
      scrollUpdateRef.current()

      if (!scrollTrigger.isActive) {
        isScrollAnimatingRef.current = false
        lastScrollProgressRef.current = progress
        return
      }

      const previousProgress = lastScrollProgressRef.current
      lastScrollProgressRef.current = progress

      if (previousProgress === null || Math.abs(progress - previousProgress) <= 0.0001) {
        return
      }

      isScrollAnimatingRef.current = true
      setHoveredId(null)

      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current)
      }

      scrollIdleTimerRef.current = setTimeout(() => {
        isScrollAnimatingRef.current = false
      }, 150)
    },
    onPinReady: () => {
      const trigger = triggerRef.current
      if (!trigger) return

      trigger.style.overflowX = 'clip'

      const pinSpacer = trigger.parentElement
      if (pinSpacer?.classList.contains('pin-spacer')) {
        pinSpacer.style.overflowX = 'clip'
        pinSpacer.style.maxWidth = '100%'
      }
    },
  })

  const updateActiveCardFromPosition = useCallback(() => {
    const section = triggerRef.current
    const sectionRect = section?.getBoundingClientRect()
    const focusX = sectionRect
      ? sectionRect.left + sectionRect.width * FOCUS_X_RATIO
      : window.innerWidth * FOCUS_X_RATIO
    let closestId = 1
    let closestDistance = Infinity

    for (const item of mergedItems) {
      const el = cardRefs.current[item.id]
      if (!el) continue

      const rect = el.getBoundingClientRect()
      const cardCenterX = rect.left + rect.width / 2
      const distance = Math.abs(cardCenterX - focusX)

      if (distance < closestDistance) {
        closestDistance = distance
        closestId = item.id
      }
    }

    setActiveCardId((prev) => (prev === closestId ? prev : closestId))
  }, [triggerRef])

  const handleCardPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (isScrollAnimatingRef.current) return

    const card = (event.target as Element).closest('[data-card-id]')
    if (!card) return

    const id = Number((card as HTMLElement).dataset.cardId)
    if (!Number.isNaN(id)) {
      setHoveredId((current) => (current === id ? current : id))
    }
  }, [])

  const handleCardPointerLeave = useCallback(() => {
    setHoveredId(null)
  }, [])

  useEffect(() => {
    scrollUpdateRef.current = updateActiveCardFromPosition
  }, [updateActiveCardFromPosition])

  useEffect(() => {
    updateActiveCardFromPosition()

    const handleResize = () => updateActiveCardFromPosition()
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('resize', handleResize)
      if (scrollIdleTimerRef.current) {
        clearTimeout(scrollIdleTimerRef.current)
      }
    }
  }, [updateActiveCardFromPosition])

  const activeBgId = hoveredId ?? activeCardId

  return (
    <section className="relative w-full max-w-full overflow-x-clip">
      <div
        ref={triggerRef}
        className="service-section relative z-10 flex min-h-[100svh] w-full max-w-full flex-col overflow-x-clip"
        aria-labelledby="care-divisions-heading"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[#ebe6f4] transition-colors duration-500 dark:bg-[#0a0a0a]"
        />

        {mergedItems.map((item) => (
          <div
            key={item.id}
            aria-hidden
            className={`absolute inset-0 transition-opacity duration-700 ${
              activeBgId === item.id ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={item.bgImage}
              alt=""
              fill
              className="object-cover"
              sizes="100vw"
              priority={item.id <= 2}
            />
          </div>
        ))}

        <div
          aria-hidden
          className={`absolute inset-0 transition-opacity duration-700 ${
            activeBgId !== null ? 'bg-black/60' : 'bg-black/40'
          }`}
        />

        <div className="relative z-10 px-5 pt-24 sm:px-10 md:px-16 md:pt-28 lg:px-20 lg:pt-32">
          <div className="mx-auto flex w-full max-w-[1320px] items-start justify-between gap-6">
            <div className="max-w-3xl">
              <RevealWrapper>
                <SectionLabel
                  className={cn(
                    'mb-4 transition-colors duration-500 md:mb-5',
                    activeBgId !== null && '!bg-white/15 !text-white/90',
                  )}
                >{header.eyebrow}</SectionLabel>
              </RevealWrapper>

              <TextAppearAnimation>
                <h2
                  id="care-divisions-heading"
                  className={`text-appear text-left transition-colors duration-500 max-md:text-4xl max-sm:text-3xl ${
                    activeBgId !== null ? 'text-white' : 'text-[#1a1a1a] dark:text-[#F2F2F2]'
                  }`}
                >
                  One Partner for the <span className="font-instrument italic">Bigger Picture.</span>
                </h2>
              </TextAppearAnimation>
              <p
                className={`mt-4 max-w-xl text-base leading-relaxed transition-colors duration-500 ${
                  activeBgId !== null ? 'text-white/80' : 'text-[#808080]'
                }`}
              >
                Your needs can extend far beyond one website or campaign. The WOW ecosystem brings together the
                capabilities required to support your organization.
              </p>
            </div>
          </div>
        </div>

        <div
          ref={contentRef}
          className="service-wrapper relative z-10 mt-auto flex w-max flex-nowrap items-end gap-4 px-5 pb-8 pe-[max(5rem,18vw)] pt-6 sm:gap-5 sm:px-10 sm:pb-10 md:gap-6 md:px-16 md:pb-12 lg:px-20 lg:pb-14"
          aria-label="Capabilities supporting healthcare and wellness organizations"
          onPointerMove={handleCardPointerMove}
          onPointerLeave={handleCardPointerLeave}
        >
          {mergedItems.map((item) => {
            const isActive = activeBgId === item.id

            return (
              <Link
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block w-[min(88vw,calc(100vw-2.5rem))] max-w-[440px] shrink-0 rounded-radius-sm border-t-2 transition-transform duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b7cff] focus-visible:ring-offset-2 sm:w-[380px] md:w-[420px] lg:w-[460px] xl:w-[600px] ${
                  isActive ? 'z-10 scale-[1.02] border-white' : 'z-0 scale-100 border-transparent'
                }`}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
              >
                <article
                  ref={(el) => {
                    cardRefs.current[item.id] = el
                  }}
                  data-card-id={item.id}
                  className={`relative flex min-h-[260px] flex-col overflow-hidden rounded-radius-sm p-6 transition-colors duration-500 sm:min-h-[280px] sm:p-7 md:min-h-[300px] md:p-8 lg:min-h-[320px] lg:p-9 xl:min-h-[340px] ${
                    isActive ? 'bg-white dark:bg-[#121212]' : 'bg-white/80 dark:bg-[#121212]/90'
                  }`}
                >
                  <h3 className="pr-2 text-[1.625rem] font-bold leading-[1.12] tracking-[-0.02em] text-[#1a1a1a] sm:pr-4 sm:text-3xl md:text-[2rem] lg:text-[2.5rem] xl:text-[2.75rem] dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-[15px] leading-[1.6] text-[#777777] sm:mt-4 sm:text-base md:text-[17px] md:leading-[1.65] lg:text-xl xl:text-2xl dark:text-[#888888]">
                    {item.description}
                  </p>

                  <div
                    className={`flex justify-end transition-all duration-300 ${
                      isActive ? 'scale-100 opacity-100' : 'pointer-events-none scale-90 opacity-0'
                    }`}
                    aria-hidden={!isActive}
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-radius-sm bg-[#8b7cff] !text-white sm:size-[52px] md:size-[56px] lg:size-[65px] xl:size-[79px]">
                      <ArrowUpRight
                        className="size-7 shrink-0 stroke-white text-white md:size-8 lg:size-9 xl:size-10"
                        strokeWidth={2}
                        color="#ffffff"
                      />
                    </span>
                  </div>
                </article>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CareDevisionOverview
