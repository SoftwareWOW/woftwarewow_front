'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import { Icon, addCollection } from '@iconify/react'
import logos from '@iconify-json/logos/icons.json'
import simpleIcons from '@iconify-json/simple-icons/icons.json'
import Marquee from 'react-fast-marquee'
import { ACCELERATE_SALES_TOOLS } from './accelerate-content'

addCollection(logos)
addCollection(simpleIcons)

/** Pipedrive wordmark from logos:pipedrive renders as a near-solid black block with brightness filters. */
const PipedriveMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="#017737"
    aria-label="Pipedrive"
    className={className}
    width={48}
    height={48}
  >
    <path d="M12.3 4.2c-3.7 0-6.7 3-6.7 6.7 0 3.7 3 6.7 6.7 6.7 1.2 0 2.3-.3 3.3-.8l3.4 3.4 1.4-1.4-3.3-3.3c.6-1 .9-2.1.9-3.4 0-3.7-3-6.7-6.7-6.7zm0 2.2c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5 2-4.5 4.5-4.5z" />
  </svg>
)

function SalesToolLogo({
  icon,
  name,
  invertInDark,
  color,
}: {
  icon: string
  name: string
  invertInDark?: boolean
  color?: string
}) {
  const markClass =
    'h-10 max-h-full w-auto max-w-[7.75rem] object-contain opacity-90 sm:h-11 sm:max-w-[8.25rem] md:h-12 md:max-w-[9rem]'

  return (
    <div className="mx-6 flex h-14 shrink-0 items-center justify-center sm:mx-5 md:mx-8 md:h-16">
      <span
        className={[
          'inline-flex items-center justify-center',
          invertInDark ? 'text-black dark:invert' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={color && !invertInDark ? { color } : undefined}
      >
        {name === 'Pipedrive' ? (
          <PipedriveMark className={markClass} />
        ) : (
          <Icon
            icon={icon}
            aria-label={name}
            className={markClass}
            style={color && !invertInDark ? { color } : undefined}
          />
        )}
      </span>
    </div>
  )
}

export default function AccelerateSalesToolsMarquee() {
  return (
    <RevealWrapper className="relative mt-6 overflow-hidden sm:mt-10">
      <Marquee pauseOnHover speed={35} gradient={false} autoFill>
        {ACCELERATE_SALES_TOOLS.map((tool) => (
          <SalesToolLogo
            key={tool.id}
            icon={tool.icon}
            name={tool.name}
            invertInDark={
              'invertInDark' in tool
                ? Boolean((tool as { invertInDark?: boolean }).invertInDark)
                : undefined
            }
            color={'color' in tool ? tool.color : undefined}
          />
        ))}
      </Marquee>
    </RevealWrapper>
  )
}
