import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'

type LearnItem = {
  title: string
  image: string
  href?: string
}

type DesignCreativityChallengeSectionProps = {
  eyebrow: string
  titleBefore: string
  titleAccent: string
  description: string
  items: ReadonlyArray<LearnItem>
}

/** Layout: homepage-03 PortfolioV3 2-col grid + centered header (hub What You'll Learn). */
export default function DesignCreativityChallengeSection({
  eyebrow,
  titleBefore,
  titleAccent,
  description,
  items,
}: DesignCreativityChallengeSectionProps) {
  return (
    <section>
      <div className="container">
        <div className="mb-10 text-center md:mb-20">
          <RevealWrapper className="reveal-me mb-3 flex justify-center">
            <SectionLabel>{eyebrow}</SectionLabel>
          </RevealWrapper>
          <TextAppearAnimation>
            <h2 className="text-appear">
              {titleBefore}
              <InstrumentText>{titleAccent}</InstrumentText>
            </h2>
          </TextAppearAnimation>
          <RevealWrapper className="reveal-me mt-4">
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#808080]">{description}</p>
          </RevealWrapper>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2 md:gap-y-5">
          {items.map((item) => (
            <RevealWrapper key={item.title} className="single-project-item underline-hover-effect">
              <Link href={item.href ?? '#'} className="w-full">
                <figure className="relative aspect-square w-full overflow-hidden rounded-radius-md">
                  <Image
                    src={item.image}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="rounded-radius-md object-cover transition-all duration-500 hover:scale-125"
                    alt={item.title}
                  />
                </figure>

                <div className="blog-title mb-1 mt-[30px] text-center">
                  <h3 className="text-center capitalize">{item.title}</h3>
                </div>
              </Link>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
