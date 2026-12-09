'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import FaqGlassIcons from '@/components/wow/shared/FaqGlassIcons'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useState } from 'react'
import { EVENTS_FAQ_HEADER, EVENTS_FAQS } from './events-content'
import type { LocalizedEventsContent } from './localize-events-content'

type EventsFaqSectionProps = {
  header?: LocalizedEventsContent['faqHeader']
  faqs?: LocalizedEventsContent['faqs']
}

export default function EventsFaqSection({
  header = EVENTS_FAQ_HEADER,
  faqs: faqItems = EVENTS_FAQS,
}: EventsFaqSectionProps = {}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    /*
      mix-blend-screen needs a light backdrop inside the same isolation group.
      Division page overflow/stacking otherwise composites the glass against transparent
      black (screen becomes a no-op → dark sticker). isolate + bg-background fixes it.
      Glow stays behind glass so it participates in the blend backdrop.
    */
    <section className="relative isolate overflow-x-clip bg-background px-3 pb-14 pt-14 transition-colors duration-300 dark:bg-background md:px-4 md:pb-16 md:pt-16 lg:pb-[88px] lg:pt-[88px] xl:pb-[100px] xl:pt-[100px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[52%] h-[95%] w-[85%] max-w-[1100px] opacity-[0.20] dark:opacity-[0.26]"
          style={{
            transform: 'translate(-50%, -50%)',
            background: `
              radial-gradient(
                ellipse 30% 34% at 33% 76%,
                rgba(255, 145, 145, 1) 0%,
                rgba(255, 145, 145, 0.65) 35%,
                rgba(255, 145, 145, 0.25) 65%,
                rgba(255, 145, 145, 0) 100%
              ),
              radial-gradient(
                ellipse 25% 35% at 43% 55%,
                rgba(255, 145, 145, 0.55) 0%,
                rgba(255, 145, 145, 0.15) 55%,
                rgba(255, 145, 145, 0) 100%
              ),
              radial-gradient(
                ellipse 34% 48% at 62% 45%,
                rgba(97, 92, 238, 1) 0%,
                rgba(97, 92, 238, 0.8) 30%,
                rgba(97, 92, 238, 0.35) 65%,
                rgba(97, 92, 238, 0) 100%
              )
            `,
            filter: 'blur(65px)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1320px]">
        <FaqGlassIcons />

        <div className="relative z-10">
          <div className="mb-8 flex flex-col items-start justify-center gap-x-10 gap-y-4 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <RevealWrapper>
                <SectionLabel className="mb-5">{header.sectionLabel}</SectionLabel>
              </RevealWrapper>
              <h2 className="text-[48px] font-light leading-[1.05] tracking-[-0.055em] text-[#0D0D0D] transition-colors duration-300 dark:text-[#F2F2F2] sm:text-[64px] md:text-[76px] lg:text-[58px] xl:text-[72px]">
                <TextAppearAnimation>
                  <span className="text-appear block font-light">
                    {header.titleBefore} <InstrumentText>{header.titleAccent}</InstrumentText>
                  </span>
                </TextAppearAnimation>
              </h2>
            </div>

            <div className="max-w-[420px] lg:text-right">
              <TextAppearAnimation>
                <p className="text-appear text-base leading-relaxed text-[#808080] transition-colors duration-300 md:text-lg">
                  {header.description}
                </p>
              </TextAppearAnimation>
              <RevealWrapper className="mt-6 flex justify-end md:mt-8">
                <ButtonComponentList>
                  <ButtonComponent href={header.viewAllHref} variant="white">
                    View All FAQ
                  </ButtonComponent>
                </ButtonComponentList>
              </RevealWrapper>
            </div>
          </div>

          <RevealWrapper className="mx-auto w-full max-w-[900px] [&>*:not(:last-child)]:mb-6">
            {faqItems.map((item, index) => (
              <div
                key={item.id}
                className={`faq-body-transition overflow-hidden border duration-[400ms] dark:bg-dark ${
                  activeIndex === index
                    ? 'border-black pb-10 dark:border-white'
                    : 'border-black/10 pb-0 dark:border-white/10'
                }`}
              >
                <div
                  className={`relative cursor-pointer py-5 max-md:px-5 md:px-10 md:py-[35px] ${
                    activeIndex === index ? 'open active' : ''
                  }`}
                  onClick={() => toggleAccordion(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      toggleAccordion(index)
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-expanded={activeIndex === index}
                >
                  <h3 className="text-xl font-light max-lg:pr-[33px] sm:text-[23px] sm:font-light md:text-[25px] md:leading-[25.2px] md:tracking-wide">
                    {item.question}
                  </h3>
                  <div
                    className={`accordion-header-icon transition-transform duration-[400ms] ${
                      activeIndex === index ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </div>
                <div
                  className={`grid transition-all duration-[400ms] ease-in-out ${
                    activeIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="faq-body-transition duration-[500ms] max-md:px-5 max-md:text-base md:px-10">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </RevealWrapper>
        </div>
      </div>
    </section>
  )
}
