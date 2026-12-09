import RevealWrapper from '@/components/animation/RevealWrapper'
import EventsToolIcons from './EventsToolIcons'
import { EVENTS_TOOLS } from './events-content'
import type { LocalizedEventsContent } from './localize-events-content'

type EventsToolsSectionProps = {
  content?: LocalizedEventsContent['tools']
}

export default function EventsToolsSection({ content = EVENTS_TOOLS }: EventsToolsSectionProps = {}) {
  return (
    <section className="about relative bg-background transition-colors duration-300 dark:bg-background">
      <div className="container relative z-10">
        <RevealWrapper className="mt-0 md:mt-4">
          <p className="mx-auto max-w-4xl text-center font-['Outfit'] text-[clamp(16px,2vw,22px)] font-light leading-[1.6] tracking-[0.02em] text-[#333333] dark:text-[#666666]">
            {content.bodyParagraph}
          </p>
        </RevealWrapper>
        <EventsToolIcons />
      </div>
    </section>
  )
}
