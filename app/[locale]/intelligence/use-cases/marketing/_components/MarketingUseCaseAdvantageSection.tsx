import gradientBg from '@/public/images/gradient-bg.png'
import Image from 'next/image'
import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'

type Pillar = {
  title: string
  description: string
}

type MarketingUseCaseAdvantageSectionProps = {
  eyebrow: string
  title: string
  /** Optional italic serif accent appended after title (e.g. “Creation.”). */
  titleAccent?: string
  description: string
  pillars: ReadonlyArray<Pillar>
  /** When true (or when there are exactly 3 pillars), cards stay centered in one row on lg+. */
  centerCards?: boolean
}

/** Layout copy: Home-02 ProcessV2 (wowmarketing RetailGrowthPillars) — four hover columns. */
export default function MarketingUseCaseAdvantageSection({
  eyebrow,
  title,
  titleAccent,
  description,
  pillars,
  centerCards,
}: MarketingUseCaseAdvantageSectionProps) {
  const centered = centerCards ?? pillars.length === 3
  const cardColClass = centered
    ? 'col-span-full sm:col-span-6 lg:col-span-4'
    : 'col-span-full sm:col-span-6 lg:col-span-4 xl:col-span-3'

  return (
    <section className="relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -z-30 -translate-x-1/2 -translate-y-1/2 scale-x-[2.2] max-lg:scale-y-[2.8]">
        <Image src={gradientBg} alt="" aria-hidden />
      </div>
      <div className="container">
        <RevealWrapper className="reveal-me mb-8 flex justify-center md:mb-10">
          <SectionLabel>{eyebrow}</SectionLabel>
        </RevealWrapper>

        <div className="mb-16 flex flex-col items-start justify-center gap-x-10 gap-y-4 md:flex-row lg:mb-24 lg:justify-between">
          <div className="flex-1 md:self-start">
            <TextAppearAnimation>
              <h2 className="text-appear">
                {title}
                {titleAccent ? (
                  <>
                    <br className="hidden md:block" />
                    <InstrumentText>{titleAccent}</InstrumentText>
                  </>
                ) : null}
              </h2>
            </TextAppearAnimation>
          </div>
          <div className="flex-1 max-md:w-full md:self-end">
            <TextAppearAnimation>
              <p className="text-appear max-w-lg text-[#808080] md:place-self-end md:text-right">{description}</p>
            </TextAppearAnimation>
          </div>
        </div>

        <RevealWrapper
          className={
            centered
              ? 'mx-auto flex max-w-5xl flex-col items-stretch justify-center gap-[1px] sm:flex-row'
              : 'grid auto-rows-fr grid-cols-12 items-stretch justify-center gap-[1px]'
          }
        >
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className={
                centered
                  ? 'group flex min-h-0 w-full flex-1 flex-col justify-start bg-backgroundBody px-7 py-10 backdrop-blur transition-all duration-300 ease-in-out hover:bg-primary dark:bg-dark dark:hover:bg-primary max-sm:border-x max-sm:border-t max-sm:border-dark/5 md:px-10 md:py-10'
                  : `group ${cardColClass} flex h-full min-h-0 flex-col justify-start bg-backgroundBody px-7 py-10 backdrop-blur transition-all duration-300 ease-in-out hover:bg-primary dark:bg-dark dark:hover:bg-primary max-sm:border-x max-sm:border-t max-sm:border-dark/5 md:px-10 md:py-10`
              }
            >
              <h4 className="pb-3 text-xl font-light leading-[1.25] tracking-[-0.02em] transition-colors duration-300 sm:text-[22px] md:text-2xl lg:text-[26px] xl:text-[28px] xl:leading-[1.2] group-hover:text-white dark:group-hover:text-white md:mb-4">
                {pillar.title}
              </h4>
              <p className="text-[17px] italic leading-[25.5px] text-[#000000b3] transition-colors duration-300 group-hover:text-white/85 dark:text-dark-100 dark:group-hover:text-white/85">
                {pillar.description}
              </p>
            </div>
          ))}
        </RevealWrapper>
      </div>
    </section>
  )
}