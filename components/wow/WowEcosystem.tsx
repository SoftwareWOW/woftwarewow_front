'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import type { Dictionary } from '@/i18n/types'
import RevealWrapper from '../animation/RevealWrapper'
import SectionLabel from './shared/SectionLabel'

type CtaId = 'best-app' | 'modern-systems' | 'boost-profits' | 'attract-new'

type WowEcosystemProps = {
  ecosystem: Dictionary['ecosystem']
}

const CTA_IDS: CtaId[] = ['best-app', 'modern-systems', 'boost-profits', 'attract-new']

/** Folder: public/images/WOW Ecosystem (space encoded for URLs). */
const ECO_DIR = '/images/WOW%20Ecosystem'

const ECO_BG = `${ECO_DIR}/${encodeURIComponent('Ecosystem BG+25_ darkness.png')}`

const ECO_IMAGES: Record<CtaId, { laptop: string; phone: string }> = {
  'best-app': {
    laptop: `${ECO_DIR}/ECO_TheBestApp_Laptop.png`,
    phone: `${ECO_DIR}/ECO_TheBestApp_Phone.png`,
  },
  'modern-systems': {
    laptop: `${ECO_DIR}/ECO_ModernSystem_Laptop.png`,
    phone: `${ECO_DIR}/ECO_ModernSystem_Phone.png`,
  },
  'boost-profits': {
    laptop: `${ECO_DIR}/ECO_BoostProfit_Laptop.png`,
    phone: `${ECO_DIR}/ECO_BoostProfit_Phone.png`,
  },
  'attract-new': {
    laptop: `${ECO_DIR}/ECO_AttractNewCustomer_Laptop.png`,
    phone: `${ECO_DIR}/ECO_AttractNewCustomer_Phone.png`,
  },
}

export default function WowEcosystem({ ecosystem }: WowEcosystemProps) {
  const [activeFlow, setActiveFlow] = useState<CtaId>('best-app')
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const update = () => setIsMobile(mediaQuery.matches)

    update()
    mediaQuery.addEventListener('change', update)
    return () => mediaQuery.removeEventListener('change', update)
  }, [])

  return (
    <section className="wow-ecosystem relative flex w-full max-w-full flex-col items-center overflow-x-clip bg-background px-2 text-foreground transition-colors duration-300 dark:bg-background max-md:justify-start sm:px-4">
      <div className="relative z-10 flex w-full flex-col items-center">
        <RevealWrapper>
          <SectionLabel className="mb-5">OUR ECOSYSTEM</SectionLabel>
        </RevealWrapper>

        <div className="mb-8 w-full max-w-4xl text-center max-md:mb-5 sm:mb-12 lg:mb-16">
          <h2 className="font-['Outfit'] text-[clamp(32px,6vw,64px)] font-light leading-[1.1] tracking-[-0.03em] text-[#000000] dark:text-[#F2F2F2]">
            {ecosystem.heading.part1}{' '}
            <span className="font-instrument italic text-inherit">
              {ecosystem.heading.highlight}
            </span>{' '}
            {ecosystem.heading.part2}
          </h2>

          <p className="mx-auto mt-8 max-w-[754px] font-['Outfit'] text-[clamp(14px,1.8vw,18px)] font-light leading-[1.6] tracking-[0.02em] text-[#808080] dark:text-[#808080] sm:mt-8">
            {ecosystem.description}
          </p>
        </div>

        <div
          className="relative w-full max-w-7xl overflow-hidden rounded-[20px] max-md:w-full max-md:max-w-[390px] md:aspect-[1200/620]"
          style={{ containerType: 'inline-size' }}
        >
          {/* Shared background for every division image — full bleed */}
          <div className="absolute inset-0 bg-[#1a1040]" aria-hidden>
            <Image
              src={ECO_BG}
              alt=""
              fill
              priority
              sizes="(max-width: 767px) 390px, (max-width: 1280px) 90vw, 1280px"
              className="object-cover object-center"
            />
          </div>

          {/*
            Content inset so map art is not cropped by the frame.
            Mobile: 15px / 10px / 15px / 10px, gap 6px — height hugs phone art.
            Desktop+: top 40px @ 1400vw; left/right/bottom 30px @ 1400vw.
          */}
          <div
            className="relative z-[1] flex w-full flex-col
              max-md:h-auto max-md:gap-[6px] max-md:px-[10px] max-md:pb-[15px] max-md:pt-[15px]
              md:h-full md:min-h-0
              md:gap-[calc(100vw*6/1400)]
              md:pt-[calc(100vw*40/1400)]
              md:px-[calc(100vw*30/1400)]
              md:pb-[calc(100vw*30/1400)]"
          >
            {/* Stacked maps — crossfade in place (no blank/white frame between swaps).
                Mobile: shrink-0 + phone aspect so the image area cannot collapse to 0. */}
            <div className="relative z-[1] w-full shrink-0 max-md:aspect-[359/417] md:min-h-0 md:flex-1 md:aspect-auto">
              {CTA_IDS.map((ctaId) => {
                const active = activeFlow === ctaId
                const src = isMobile ? ECO_IMAGES[ctaId].phone : ECO_IMAGES[ctaId].laptop

                return (
                  <motion.div
                    key={ctaId}
                    className="absolute inset-0"
                    initial={false}
                    animate={{
                      opacity: active ? 1 : 0,
                      scale: active ? 1 : 1.025,
                    }}
                    transition={{
                      opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                    }}
                    style={{
                      zIndex: active ? 2 : 1,
                      pointerEvents: active ? 'auto' : 'none',
                    }}
                    aria-hidden={!active}
                  >
                    <Image
                      src={src}
                      alt={active ? ecosystem.ctas[ctaId] : ''}
                      fill
                      priority={ctaId === 'best-app'}
                      sizes="(max-width: 767px) 390px, (max-width: 1280px) 90vw, 1280px"
                      className="object-contain object-center"
                    />
                  </motion.div>
                )
              })}
            </div>

            <div className="relative z-[4] flex w-full shrink-0 items-stretch justify-center gap-1 sm:gap-2 md:gap-3">
              {CTA_IDS.map((ctaId) => {
                const active = activeFlow === ctaId
                const label = ecosystem.ctas[ctaId]

                return (
                  <motion.button
                    key={ctaId}
                    layout
                    type="button"
                    onClick={() => setActiveFlow(ctaId)}
                    onMouseEnter={() => setActiveFlow(ctaId)}
                    aria-pressed={active}
                    aria-label={label}
                    transition={{
                      layout: { type: 'spring', stiffness: 420, damping: 34 },
                    }}
                    className={`relative flex items-center justify-center overflow-hidden rounded-md font-light outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                      isMobile ? 'min-h-[36px]' : 'min-h-[34px] sm:min-h-[44px] md:min-h-[52px]'
                    } ${
                      active
                        ? 'bg-[#615CCE] text-white'
                        : 'bg-white text-[#171717] dark:bg-[#151515] dark:text-white'
                    }`}
                    style={{
                      flex: active ? 2.4 : 0.65,
                    }}
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      {active ? (
                        <motion.span
                          key={`${ctaId}-label`}
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{
                            duration: 0.2,
                            ease: [0.65, 0, 0.35, 1],
                          }}
                          className="whitespace-nowrap px-2 uppercase tracking-[0.18em] text-inherit sm:px-3 md:px-4"
                          style={{
                            fontSize: isMobile ? '9px' : 'clamp(10px, 1.8cqw, 20px)',
                          }}
                        >
                          {label}
                        </motion.span>
                      ) : (
                        <motion.span
                          key={`${ctaId}-plus`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2, ease: [0.65, 0, 0.35, 1] }}
                          className="flex size-full items-center justify-center text-base font-light text-inherit sm:text-lg"
                          aria-hidden
                        >
                          +
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
