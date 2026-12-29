'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import ButtonComponent from '@/components/wow/shared/ButtonComponent'
import HeadingWithInstrument from '@/components/wow/shared/HeadingWithInstrument'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'
import type { CmsTechnologiesSection } from '@/lib/strapi/mappers/page-sections'
import { mergeFeatureItems, mergeSectionHeader } from '@/lib/strapi/cms-section-props'

const DEFAULT_ARTICLES = [
  {
    id: 1,
    date: 'JUNE 7, 2026',
    title: 'What Is a Superagency — and Why Growing Businesses Need One in 2026',
    description:
      'Why fragmented vendors slow growth — and how an integrated partner helps you move faster with fewer blind spots.',
    thumbnail: '/images/wow/Hero/Growth/image (1).png',
    href: '/blog',
  },
  {
    id: 2,
    date: 'JUNE 7, 2026',
    title: 'How AI Personalization Improves Your Website Without Adding Complexity',
    description:
      'Practical ways to use AI for better content, smarter experiences, and stronger conversions — without rebuilding everything.',
    thumbnail: '/images/wow/Hero/Growth/image (2).png',
    href: '/blog',
  },
  {
    id: 3,
    date: 'JUNE 7, 2024',
    title: 'From Social Media to CRM: Building a Sales Funnel That Actually Converts',
    description:
      'How to connect awareness, engagement, and follow-up into one system that turns interest into revenue.',
    thumbnail: '/images/wow/Hero/Growth/image (2).png',
    href: '/blog',
  },
]

type StrategyPlaybooksProps = Partial<CmsTechnologiesSection>

const StrategyPlaybooks = ({
  eyebrow = 'Playbooks &amp; Insights',
  title = '',
  accentTitle = '',
  description,
  items,
}: StrategyPlaybooksProps = {}) => {
  const header = mergeSectionHeader({ eyebrow, title, accentTitle, description }, { eyebrow, title, accentTitle, description })
  const mergedItems = mergeFeatureItems(DEFAULT_ARTICLES, items)


  return (
    <section className="relative overflow-hidden bg-background px-3 transition-colors duration-300 dark:bg-background md:px-4">
      <div className="absolute inset-0 opacity-0 dark:opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, color-mix(in srgb, currentColor 5%, transparent) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 dark:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, color-mix(in srgb, #ffffff 0%, rgba(0,0,0,0.05)) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px]">
        <RevealWrapper>
          <SectionLabel className="mb-5">{header.eyebrow}</SectionLabel>
        </RevealWrapper>
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <HeadingWithInstrument
              className="max-w-[640px] font-light leading-[1.1] tracking-[-0.02em] text-[#0D0D0D] transition-colors duration-300 dark:text-[#F2F2F2]"
              before="Strategy playbooks &"
              accent="growth insights"
            />
          </div>
          <RevealWrapper className="max-w-[420px] lg:text-right">
            <p className="text-base leading-relaxed text-[#808080] transition-colors duration-300">
              Growth guides, AI adoption, SEO, branding, digital transformation, sales, and marketing resources for
              owners who want clarity — not jargon.
            </p>

            <div className="mt-6 flex justify-end md:mt-8">
              <ButtonComponent href="/blog" variant="secondary">
                View All Articles
              </ButtonComponent>
            </div>
          </RevealWrapper>
        </div>

        <div className="divide-y divide-[#e5e5e5] dark:divide-white/10">
          {mergedItems.map((article) => (
            <RevealWrapper
              key={article.id}
              className="group grid grid-cols-1 gap-6 border-b border-[#1515151A] py-8 transition-all duration-300 first:pt-0 last:pb-0 md:grid-cols-[auto_1fr] md:items-stretch md:gap-10 lg:gap-14"
            >
              <Link
                href={article.href}
                className="relative block w-full shrink-0 overflow-hidden rounded-radius-sm border border-[#e5e5e5] shadow-sm transition-all duration-300 hover:shadow-md dark:border-white/5 dark:shadow-none md:h-full md:w-auto md:self-stretch"
              >
                <Image
                  src={article.thumbnail}
                  alt=""
                  width={340}
                  height={220}
                  className="aspect-[340/220] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-full md:w-auto md:max-w-none"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <SectionLabel className="mb-3">{article.date}</SectionLabel>

                <Link href={article.href}>
                  <h3 className="mb-2 max-w-3xl text-[clamp(1.25rem,2.5vw,2rem)] font-normal leading-[1.25] tracking-[-0.02em] text-[#0D0D0D] transition-colors duration-300 hover:text-[#8b7cff] dark:text-[#F2F2F2] dark:hover:text-[#b794f4]">
                    {article.title}
                  </h3>
                </Link>

                <p className="mb-4 max-w-3xl text-sm leading-relaxed text-[#808080] transition-colors duration-300 md:text-base">
                  {article.description}
                </p>

                <div className="flex justify-start">
                  <ButtonComponent href={article.href} variant="white">
                    Read More
                  </ButtonComponent>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StrategyPlaybooks
