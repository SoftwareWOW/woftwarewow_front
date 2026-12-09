import RevealWrapper from '@/components/animation/RevealWrapper'
import SocialPlatformIcons from './SocialPlatformIcons'
import type { LocalizedSocialContent } from './localize-social-content'
import { SOCIAL_CREATIVE_TOOLS } from './social-content'

export default function SocialCreativeToolsSection({
  content = SOCIAL_CREATIVE_TOOLS,
}: {
  content?: LocalizedSocialContent['creativeTools']
}) {
  const { bodyParagraph } = content

  return (
    <section className="about relative bg-background transition-colors duration-300 dark:bg-background">
      <div className="container relative z-10">
        <RevealWrapper className="mt-0 md:mt-4">
          <p className="mx-auto max-w-4xl text-center font-['Outfit'] text-[clamp(16px,2vw,22px)] font-light leading-[1.6] tracking-[0.02em] text-[#333333] dark:text-[#666666]">
            {bodyParagraph}
          </p>
        </RevealWrapper>
        <SocialPlatformIcons />
      </div>
    </section>
  )
}
