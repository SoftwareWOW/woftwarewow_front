import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { ArrowDown } from 'lucide-react'
import { HOST_PROBLEM } from './host-content'
import type { LocalizedHostContent } from './localize-host-content'

const cardClassName =
  'relative rounded-radius-md border border-secondary/15 bg-background px-[30px] pb-[30px] pt-8 dark:border-backgroundBody/25 dark:bg-background md:pt-12'

const ArrowSteps = ({ steps }: { steps: readonly string[] }) => (
  <div className="flex flex-col items-start gap-3 text-left">
    {steps.map((step) => (
      <div key={step} className="flex w-full flex-row flex-nowrap items-center gap-3">
        <ArrowDown aria-hidden className="size-5 shrink-0 opacity-40 text-secondary dark:text-backgroundBody" strokeWidth={1.5} />
        <p className="text-base leading-[1.5] text-secondary/70 dark:text-backgroundBody/70 md:text-[17px]">{step}</p>
      </div>
    ))}
  </div>
)

type HostProblemSectionProps = {
  content?: LocalizedHostContent['problem']
}

export default function HostProblemSection({ content = HOST_PROBLEM }: HostProblemSectionProps = {}) {

  return (
    <section className="relative overflow-hidden bg-background transition-colors duration-300 dark:bg-background">
      <div className="container">
        <div className="text-center">
          <RevealWrapper className="reveal-me mb-3 flex justify-center">
            <SectionLabel>{content.eyebrow}</SectionLabel>
          </RevealWrapper>
          <TextAppearAnimation>
            <h2 className="text-appear mx-auto mb-5 md:mb-8">
              {content.titleBefore} <InstrumentText>{content.titleAccent}</InstrumentText>
            </h2>
          </TextAppearAnimation>
          <RevealWrapper className="reveal-me">
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#808080] md:text-lg">{content.description}</p>
          </RevealWrapper>
        </div>

        <RevealWrapper className="reveal-me mt-10 grid justify-center gap-6 md:mt-16 lg:grid-cols-2 lg:gap-8">
          <div className={cardClassName}>
            <h6 className="mb-2 text-2xl font-light uppercase tracking-[0.04em] text-secondary dark:text-backgroundBody md:text-3xl">
              {content.withoutAiLabel}
            </h6>
            <p className="mb-6 text-base text-[#808080]">{content.leftContextLine}</p>
            <ArrowSteps steps={content.withoutSteps} />
          </div>

          <div className={cardClassName}>
            <h6 className="mb-2 text-2xl font-light uppercase tracking-[0.04em] text-inherit md:text-3xl">
              {content.withAiLabel}
            </h6>
            <p className="mb-6 text-base text-secondary dark:text-backgroundBody">{content.rightContextLine}</p>
            <ArrowSteps steps={content.withSteps} />
          </div>
        </RevealWrapper>

        <RevealWrapper className="reveal-me mt-10 text-center md:mt-14">
          <p className="mx-auto mb-8 max-w-3xl text-base leading-relaxed text-[#808080] md:text-lg">{content.footerSummary}</p>
          <ButtonComponentList>
            <ButtonComponent href={content.ctaHref} variant="white">
              {content.ctaLabel}
            </ButtonComponent>
          </ButtonComponentList>
        </RevealWrapper>
      </div>
    </section>
  )
}
