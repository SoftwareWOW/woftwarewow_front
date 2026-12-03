'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import FaqGlassIcons from '@/components/wow/shared/FaqGlassIcons'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import { useMemo, useState } from 'react'

const FAQ_HEADER = {
  sectionLabel: 'FAQ',
  titleBefore: 'Questions,',
  titleAccent: 'Answered',
  description:
    'Answers to common questions about our services, process, pricing, and how we help businesses grow.',
  viewAllHref: '/faq',
} as const

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'What can AI automate in my business?',
    answer:
      'AI can handle repetitive tasks like lead qualification, customer support replies, data entry, reporting, and routine workflows—so your team can focus on higher-value work.',
  },
  {
    id: 2,
    question: 'Do I need to know which AI technology I want?',
    answer:
      'No. We start with your business goals and workflows, then recommend the right approach—whether that is an assistant, automation, analytics, or a combination.',
  },
  {
    id: 3,
    question: 'Can you build AI assistants or chatbots?',
    answer:
      'Yes. We design and deploy AI assistants and chatbots for customer support, lead qualification, internal knowledge, and service enquiries—connected to the tools you already use.',
  },
  {
    id: 4,
    question: 'Can AI connect with our existing systems?',
    answer:
      'Yes. We integrate with CRMs, help desks, email, chat platforms, and other systems so intelligence flows through your current stack instead of replacing it.',
  },
  {
    id: 5,
    question: 'Can you help us understand where to use AI?',
    answer:
      'Yes. The engagement can begin with identifying workflows, bottlenecks, and opportunities before deciding what should be implemented.',
  },
  {
    id: 6,
    question: 'Do you provide predictive analytics?',
    answer:
      'Yes. We build predictive insights and reporting that help you anticipate demand, spot risks, and make faster, more informed decisions.',
  },
] as const

/** Layout aligned with WOW Design FAQ — 3-column cards + glass icons. */
export default function IntelligenceRfq() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null)

  const faqColumns = useMemo(() => {
    const columns: Array<Array<(typeof FAQ_ITEMS)[number]>> = [[], [], []]
    FAQ_ITEMS.forEach((faq, index) => {
      columns[index % 3].push(faq)
    })
    return columns
  }, [])

  const toggleAccordion = (id: number) => {
    setActiveAccordion((prevActive) => (prevActive === id ? null : id))
  }

  return (
    <section className="relative overflow-x-clip px-3 md:px-4">
      <div className="relative mx-auto max-w-[1320px]">
        <FaqGlassIcons />
        <div className="relative z-10">
          <div className="mb-8 flex flex-col items-start justify-center gap-x-10 gap-y-4 md:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <RevealWrapper>
                <SectionLabel className="mb-5">{FAQ_HEADER.sectionLabel}</SectionLabel>
              </RevealWrapper>

              <h2 className="!text-[clamp(2rem,4.571428571vw,4rem)] font-light leading-[1.05] tracking-[-0.055em] text-[#0D0D0D] transition-colors duration-300 dark:text-[#F2F2F2]">
                <TextAppearAnimation>
                  <span className="text-appear block font-light">
                    {FAQ_HEADER.titleBefore} <InstrumentText>{FAQ_HEADER.titleAccent}</InstrumentText>
                  </span>
                </TextAppearAnimation>
              </h2>
            </div>

            <div className="max-w-[420px] lg:text-right">
              <TextAppearAnimation>
                <p className="text-appear text-base leading-relaxed text-[#808080] transition-colors duration-300 md:text-lg">
                  {FAQ_HEADER.description}
                </p>
              </TextAppearAnimation>
              <RevealWrapper className="mt-6 flex justify-end md:mt-8">
                <ButtonComponentList>
                  <ButtonComponent href={FAQ_HEADER.viewAllHref} variant="white">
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
