'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import { Icon } from '@/components/shared/brand-icon'
import { DESIGN_CREATIVE_TOOL_ICONS } from './design-content'

function CreativeToolLogo({ icon, name }: { icon: string; name: string }) {
  return (
    <figure className="flex size-14 shrink-0 items-center justify-center overflow-hidden sm:size-16 md:size-[4.5rem]">
      <Icon
        icon={icon}
        width={44}
        height={44}
        aria-label={name}
        className="max-h-full max-w-full text-secondary dark:text-backgroundBody"
      />
    </figure>
  )
}

export default function DesignCreativeToolsMarquee() {
  return (
    <RevealWrapper className="relative mt-6 overflow-x-auto overflow-y-hidden md:mt-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-6 px-2 sm:gap-x-10 md:gap-x-12">
        {DESIGN_CREATIVE_TOOL_ICONS.map((tool) => (
          <CreativeToolLogo key={tool.id} icon={tool.icon} name={tool.name} />
        ))}
      </div>
    </RevealWrapper>
  )
}
