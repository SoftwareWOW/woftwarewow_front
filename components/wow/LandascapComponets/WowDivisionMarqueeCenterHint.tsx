'use client'

import type { MarqueeDivisionHint } from '@/components/wow/LandascapComponets/WowDivisionMarqueeLogoHover'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

type WowDivisionMarqueeCenterHintProps = {
  hint: MarqueeDivisionHint | null
}

/** ~300px marquee hover card; height follows content (no extra bottom gap). */
const CARD_CLASS =
  'flex w-[min(300px,calc(100vw-2rem))] max-w-[300px] flex-col gap-3 overflow-hidden rounded-radius-sm bg-backgroundBody px-5 pt-5 pb-5 shadow-box ring-1 ring-foreground/5 transition-colors duration-300 dark:bg-dark'

const CARD_GAP_PX = 12
const CARD_MAX_WIDTH_PX = 300
const VIEWPORT_PAD_PX = 16

/** Always place the card below the hovered logo. */
function cardPosition(anchor: MarqueeDivisionHint['anchor']) {
  const cardWidth = Math.min(CARD_MAX_WIDTH_PX, window.innerWidth - VIEWPORT_PAD_PX * 2)
  const centerX = anchor.left + anchor.width / 2
  const left = Math.min(
    Math.max(centerX - cardWidth / 2, VIEWPORT_PAD_PX),
    window.innerWidth - cardWidth - VIEWPORT_PAD_PX,
  )

  return {
    left,
    width: cardWidth,
    // Top edge of the card sits just under the logo bottom.
    top: anchor.top + anchor.height + CARD_GAP_PX,
  }
}

export default function WowDivisionMarqueeCenterHint({ hint }: WowDivisionMarqueeCenterHintProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isSvg = hint?.imageSrc.toLowerCase().endsWith('.svg')
  const pos = hint ? cardPosition(hint.anchor) : null

  return createPortal(
    <AnimatePresence mode="wait">
      {hint && pos ? (
        <motion.div
          key={hint.divisionId}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none fixed z-[1200]"
          style={{
            left: pos.left,
            top: pos.top,
            width: pos.width,
          }}
        >
          <div className={CARD_CLASS}>
            <div className="relative h-[11rem] w-full shrink-0 overflow-hidden rounded-radius-sm sm:h-[11.5rem]">
              <Image
                src={hint.imageSrc}
                alt=""
                fill
                className="object-cover"
                sizes="300px"
                unoptimized={isSvg}
              />
            </div>
            <p className="text-center font-outfit text-sm font-light leading-snug text-secondary dark:text-[#F2F2F2] sm:text-base">
              {hint.title}
            </p>
            <p className="text-center font-outfit text-xs font-light leading-relaxed text-[#808080] sm:text-sm sm:leading-relaxed">
              {hint.description}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
