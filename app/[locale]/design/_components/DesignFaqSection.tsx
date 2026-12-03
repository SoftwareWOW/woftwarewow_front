'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { DESIGN_FAQ_HEADER, DESIGN_FAQS } from './design-content'

/** Same glass plus as Superagency homepage FAQ — black bg knocks out via mix-blend-mode: screen. */
const FAQ_GLASS_PLUS = '/images/wow/faq/glassyicon1.png'

export default function DesignFaqSection() {
  const faqItems = DESIGN_FAQS
  const header = DESIGN_FAQ_HEADER
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null)

  const faqColumns = useMemo(() => {
    const columns: Array<Array<(typeof DESIGN_FAQS)[number]>> = [[], [], []]
    faqItems.forEach((faq, index) => {
      columns[index % 3].push(faq)
    })
    return columns
  }, [faqItems])

  const toggleAccordion = (id: number) => {
    setActiveAccordion((prevActive) => (prevActive === id ? null : id))
  }

  return (
    <section className="relative overflow-x-clip px-3 md:px-4">
      {/* Glass icons anchored to content width so they stay in place when zooming out */}
      <div className="relative mx-auto max-w-[1320px]">
        {/* Decorative glass plus — top left */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-6 top-2 z-0 w-[140px] select-none mix-blend-screen sm:-left-10 sm:top-0 sm:w-[200px] md:-left-12 md:w-[280px] lg:-left-16 lg:w-[340px] xl:w-[400px]"
        >
          <Image
            src={FAQ_GLASS_PLUS}
            alt=""
            width={400}
            height={400}
            className="h-auto w-full origin-center animate-faq-glass-float object-contain will-change-transform"
            priority={false}
          />
        </div>

        {/* Decorative glass plus — bottom right (lowered to sit under last cards) */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-16 -right-6 z-0 w-[150px] select-none mix-blend-screen sm:-bottom-20 sm:-right-8 sm:w-[220px] md:-bottom-24 md:-right-10 md:w-[300px] lg:-bottom-40 lg:-right-20 lg:w-[380px] xl:w-[440px]"
        >
          <div className="origin-center rotate-[18deg]">
            <Image
              src={FAQ_GLASS_PLUS}
              alt=""
              width={440}
              height={440}
              className="h-auto w-full origin-center animate-faq-glass-float-alt object-contain will-change-transform"
              priority={false}
            />
          </div>
        </div>

        <div className="relative z-10">
        <div className="mb-8 flex flex-col items-start justify-center gap-x-10 gap-y-4 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <RevealWrapper>
              <SectionLabel className="mb-5">{header.sectionLabel}</SectionLabel>
            </RevealWrapper>

            <h2 className="!text-[clamp(2rem,4.571428571vw,4rem)] font-light leading-[1.05] tracking-[-0.055em] text-[#0D0D0D] transition-colors duration-300 dark:text-[#F2F2F2]">
              <TextAppearAnimation>
                <span className="text-appear block font-light">
                  {header.titleLine1}
                  <br />
                  <span className="whitespace-nowrap">
                    {header.titleLine2Before}
                    <InstrumentText>{header.titleAccent}</InstrumentText>
                  </span>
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

        <div className="mx-auto grid w-full grid-cols-1 items-start gap-7 md:grid-cols-2 lg:grid-cols-3">
          {faqColumns.map((faqArray, index) => (
            <RevealWrapper key={index} className="space-y-[30px]">
              {faqArray.map((faq) => (
                <div className="reveal-me" key={faq.id}>
                  <div
                    className={`accordion-itemV4 faq-body-transition relative flex w-full cursor-pointer flex-col border px-6 pb-6 pt-6 duration-300 dark:bg-dark ${
                      activeAccordion === faq.id
                        ? 'open active border-black dark:border-white'
                        : 'border-black/10 dark:border-white/10'
                    }`}
                    data-active={activeAccordion === faq.id ? true : false}
                    onClick={() => toggleAccordion(faq.id)}
                  >
                    <h3 className="text-[23px] font-light tracking-normal md:text-[25px] md:leading-[34.2px]">
                      {faq.question}
                    </h3>
                    <div
                      className={`grid transition-all duration-[400ms] ease-in-out ${
                        activeAccordion === faq.id ? 'mt-6 grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="accordion-bodyV4 transition-transform duration-[400] ease-in-out">
                          <p className="font-[375]">{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-auto flex justify-end pt-6">
                      <div
                        className={`accordion-header-iconV4 !relative !bottom-auto !right-auto aspect-square shrink-0 !rounded-full transition-transform duration-[400ms] dark:border-dark ${
                          activeAccordion === faq.id ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </RevealWrapper>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}
