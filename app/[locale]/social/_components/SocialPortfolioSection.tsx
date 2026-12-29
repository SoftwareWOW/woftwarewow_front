'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'
import type { CmsLandingWorkExplorer } from '@/lib/strapi/types/division-landing'
import { mapWorkExplorerToSocialPortfolio } from '@/lib/strapi/division-landing/map-social-portfolio-work'
import { useMemo, useState } from 'react'
import type { LocalizedSocialContent } from './localize-social-content'
import { SOCIAL_PORTFOLIO } from './social-content'

type PortfolioProject = (typeof SOCIAL_PORTFOLIO.projects)[number]

type SocialPortfolioSectionProps = {
  content?: LocalizedSocialContent['portfolio']
  projects?: readonly PortfolioProject[]
  workExplorer?: CmsLandingWorkExplorer
}

export default function SocialPortfolioSection({
  content = SOCIAL_PORTFOLIO,
  projects,
  workExplorer,
}: SocialPortfolioSectionProps) {
  const useCmsWork = Boolean(workExplorer?.cards.length)
  const cmsPortfolio = useCmsWork ? mapWorkExplorerToSocialPortfolio(workExplorer!) : null
  const filters = cmsPortfolio?.filters ?? content.filters
  const projectList = cmsPortfolio?.projects ?? projects ?? content.projects
  const [activeCategory, setActiveCategory] = useState('ALL')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') return projectList
    return projectList.filter((project) => project.category === activeCategory)
  }, [activeCategory, projectList])

  return (
    <section className="bg-background transition-colors duration-300 dark:bg-background">
      <div className="container">
        <div className="mb-8 flex flex-col gap-8 md:mb-12 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-3xl">
            <RevealWrapper className="mb-3">
              <SectionLabel>{content.eyebrow}</SectionLabel>
            </RevealWrapper>
            <TextAppearAnimation>
              <h2 className="text-appear">
                {content.titleBefore}
                <InstrumentText>{content.titleAccent}</InstrumentText>
              </h2>
            </TextAppearAnimation>
          </div>
          <div className="w-full max-w-md lg:pt-2">
            <RevealWrapper className="reveal-me">
              <p className="text-base leading-relaxed text-[#808080] md:text-right md:text-lg">{content.description}</p>
            </RevealWrapper>
            <RevealWrapper className="reveal-me mt-6 flex md:justify-end">
              <ButtonComponentList>
                <ButtonComponent href={content.ctaHref} variant="secondary">
                  {content.ctaLabel}
                </ButtonComponent>
              </ButtonComponentList>
            </RevealWrapper>
          </div>
        </div>

        <RevealWrapper className="mb-8 md:mb-10">
          <div
            role="tablist"
            aria-label="Social portfolio categories"
            className="flex w-full flex-nowrap overflow-x-auto overflow-y-hidden rounded-radius-sm border border-[#e5e5e5] bg-[#f5f5f5] [-webkit-overflow-scrolling:touch] dark:border-white/10 dark:bg-dark/50 sm:overflow-hidden"
          >
            {filters.map((category, index) => {
              const isActive = activeCategory === category.slug
              return (
                <button
                  key={category.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.slug)}
                  className={`relative shrink-0 whitespace-nowrap px-3 py-3.5 text-center text-[11px] font-light uppercase tracking-[0.14em] transition-colors duration-300 sm:flex-1 sm:shrink sm:px-4 sm:py-4 sm:text-xs md:text-[13px] ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'bg-background text-[#0D0D0D] hover:bg-[#8b7cff]/10 dark:text-[#F2F2F2] dark:hover:bg-white/5'
                  } ${index > 0 ? 'border-l border-[#1515151A] dark:border-[#EDF0F51A]' : ''}`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        </RevealWrapper>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
          {filteredProjects.map((project) => (
            <RevealWrapper key={project.id} as="article" className="reveal-me group">
              <Link href={project.href} className="block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-radius-sm">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 text-[11px] font-light uppercase tracking-[0.12em] text-[#808080] sm:text-xs">
                  <span>{project.industryLabel}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-2 text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-tight tracking-[-0.02em] text-[#0D0D0D] transition-colors duration-300 group-hover:text-primary dark:text-[#F2F2F2]">
                  {project.title}
                </h3>
              </Link>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
