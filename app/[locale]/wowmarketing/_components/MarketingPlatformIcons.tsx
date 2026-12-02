'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import { Icon, addCollection } from '@iconify/react'
import logos from '@iconify-json/logos/icons.json'
import simpleIcons from '@iconify-json/simple-icons/icons.json'
import { MARKETING_PLATFORM_ICONS } from './marketing-content'

addCollection(logos)
addCollection(simpleIcons)

function PlatformLogo({ icon, name }: { icon: string; name: string }) {
  return (
    <figure className="group flex min-h-[72px] w-full items-center justify-center border-b border-r border-black/10 px-3 py-5 transition-colors duration-300 last:border-r-0 hover:border-[#615CCE] hover:bg-[#615CCE] dark:border-white/10 sm:min-h-[80px] sm:px-4 md:min-h-[88px] md:border-b-0 md:py-6 lg:min-h-[96px]">
      <Icon
        icon={icon}
        width={40}
        height={40}
        aria-label={name}
        className="max-h-[40px] max-w-[40px] brightness-0 transition duration-300 group-hover:brightness-0 group-hover:invert dark:invert sm:max-h-[44px] sm:max-w-[44px]"
      />
    </figure>
  )
}

/** Same layout as SoftwareWowPlatformIcons — static row with Figma hover. */
export default function MarketingPlatformIcons() {
  return (
    <RevealWrapper className="relative mt-6 md:mt-10">
      <div className="w-full overflow-hidden border border-black/10 bg-background transition-colors duration-300 dark:border-white/10 dark:bg-background">
        <div className="grid w-full grid-cols-4 md:grid-cols-8 md:[&>*:nth-child(8)]:border-r-0 max-md:[&>*:nth-child(4)]:border-r-0 max-md:[&>*:nth-child(8)]:border-r-0">
          {MARKETING_PLATFORM_ICONS.map((tool) => (
            <PlatformLogo key={tool.id} icon={tool.icon} name={tool.name} />
          ))}
        </div>
      </div>
    </RevealWrapper>
  )
}
