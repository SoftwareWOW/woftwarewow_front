'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent from '@/components/wow/shared/ButtonComponent'
import Image from 'next/image'

const HERO_IMAGE = '/images/wow/divisionlandingpage/Social Media Mockup 1.png'

type SocialHeroProps = {
  titleBefore?: string
  titleAccent?: string
  description?: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  imageAlt?: string
}

export default function SocialHero({
  titleBefore = 'This is where content becomes',
  titleAccent = 'community.',
  description = 'Create social strategies, ads, and influencer campaigns that convert engagement into sales.',
  primaryCta = { label: 'Start Growing Socially', href: '/contact' },
  secondaryCta = { label: 'Book a Strategy Call', href: '/meet' },
  imageAlt = 'Social media content and community mockup',
}: SocialHeroProps = {}) {
  return (
    <section className="relative overflow-x-clip bg-backgroundBody px-3 pt-2 transition-colors duration-300 dark:bg-dark md:px-4 md:pt-2 lg:overflow-visible lg:pt-4 xl:pt-6">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-8 sm:gap-10 lg:flex-row lg:items-center lg:gap-6 xl:gap-10 2xl:gap-12">
        <div className="flex w-full shrink-0 flex-col items-center gap-8 text-center sm:gap-10 lg:w-[46%] lg:items-start lg:gap-10 lg:text-left xl:w-[44%] 2xl:w-[42%] 2xl:gap-16">
          <TextAppearAnimation>
            <h1 className="max-w-xl text-[clamp(2rem,5vw,3.25rem)] font-light leading-[1.12] tracking-tight text-secondary dark:text-backgroundBody">
              {titleBefore}{' '}
              <span className="font-instrument italic !bg-none !bg-clip-border !text-inherit">
                {titleAccent}
              </span>
            </h1>
          </TextAppearAnimation>

          <RevealWrapper delay={0.15} className="max-w-lg">
            <p className="text-base leading-relaxed text-colorText dark:text-dark-100 sm:text-lg">
              {description}
            </p>
          </RevealWrapper>

          <div className="flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center lg:items-start lg:justify-start">
            <ButtonComponent href={primaryCta.href} variant="primary">
              {primaryCta.label}
            </ButtonComponent>
            <ButtonComponent href={secondaryCta.href} variant="secondary">
              {secondaryCta.label}
            </ButtonComponent>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-1 items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-[min(100%,560px)] lg:max-w-[min(100%,880px)]">
            <Image
              src={HERO_IMAGE}
              alt={imageAlt}
              width={1760}
              height={1320}
              priority
              className="h-auto w-full object-contain"
              sizes="(max-width: 1024px) 100vw, 880px"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
