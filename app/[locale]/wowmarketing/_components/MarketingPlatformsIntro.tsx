import RevealWrapper from '@/components/animation/RevealWrapper'
import MarketingPlatformIcons from './MarketingPlatformIcons'
import { MARKETING_PLATFORMS_INTRO } from './marketing-content'

type MarketingPlatformsIntroProps = {
  intro?: string
}

const INTRO_HIGHLIGHT = 'industry-leading'

export default function MarketingPlatformsIntro({
  intro = MARKETING_PLATFORMS_INTRO,
}: MarketingPlatformsIntroProps = {}) {
  const highlightIndex = intro.indexOf(INTRO_HIGHLIGHT)
  const introBefore = highlightIndex === -1 ? intro : intro.slice(0, highlightIndex)
  const introAfter = highlightIndex === -1 ? '' : intro.slice(highlightIndex + INTRO_HIGHLIGHT.length)

  return (
    <section className="relative bg-background transition-colors duration-300 dark:bg-background">
      <div className="container relative z-10">
        <RevealWrapper>
          <p className="mx-auto max-w-4xl text-center font-['Outfit'] text-[clamp(16px,2vw,22px)] font-light leading-[1.6] tracking-[0.02em] text-[#333333] dark:text-[#666666]">
            {introBefore}
            {highlightIndex === -1 ? null : (
              <span className="font-light text-secondary dark:text-backgroundBody">{INTRO_HIGHLIGHT}</span>
            )}
            {introAfter}
          </p>
        </RevealWrapper>
        <MarketingPlatformIcons />
      </div>
    </section>
  )
}
