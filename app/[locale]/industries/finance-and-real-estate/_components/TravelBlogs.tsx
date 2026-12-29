import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import Link from '@/components/shared/SiteLink'
import type { CmsPackageListSection } from '@/lib/strapi/mappers/page-sections'
import { legacyNavCardSrc } from '@/components/wow/nav/landing-nav-images'
import { CMS_IMAGE_SIZES, CmsResponsiveImage, mergePackageListItems, mergeSectionHeader } from '@/lib/strapi/cms-section-props'

const packages = [
  {
    number: '01',
    title: 'Sales Acceleration',
    description:
      'Strengthen your lead generation, CRM, follow-up, automation, funnels, and sales processes.',
    href: '/packages/sales-acceleration',
    image: legacyNavCardSrc('Sales Acceleration 1.png'),
  },
  {
    number: '02',
    title: 'Brand Authority',
    description:
      'Strengthen your positioning, credibility, identity, and professional presence in a trust-driven market.',
    href: '/packages/brand-authority',
    image: '/images/wow/LandingPageNaveBare/Branding%20%26%20Creative%202.svg',
  },
  {
    number: '03',
    title: 'Website Growth Engine',
    description:
      'Create a stronger digital experience designed to build trust, generate inquiries, and support conversion.',
    href: '/packages/website-growth-engine',
    image: '/images/wow/LandingPageNaveBare/Website%201%202.svg',
  },
]

/** Layout: Home-13 TravelBlogs — 3 overlapping content panels. Title underline on hover. */
type TravelBlogsProps = Partial<CmsPackageListSection>

const TravelBlogs = (cmsSection: TravelBlogsProps = {}) => {
  const { eyebrow = 'RECOMMENDED SOLUTIONS', title, accentTitle, description } = cmsSection
  const header = mergeSectionHeader({ eyebrow, title, accentTitle, description }, { eyebrow, title, accentTitle, description })
  const mergedItems = mergePackageListItems(packages, cmsSection)


  return (
    <section className="relative overflow-visible pb-28 md:pb-40 lg:pb-48">
      <div className="container">
        <div className="mb-16 flex flex-col items-start justify-center gap-x-10 gap-y-4 md:flex-row lg:mb-24 lg:justify-between">
          <div className="flex-1 md:self-start">
            <RevealWrapper className="reveal-me mb-3">
              <SectionLabel>{header.eyebrow}</SectionLabel>
            </RevealWrapper>
            <TextAppearAnimation>
              <h2 className="text-appear">Packages Built for High-Trust Growth.</h2>
            </TextAppearAnimation>
          </div>
          <div className="w-full md:max-w-[370px] md:self-end lg:max-w-[470px]">
            <TextAppearAnimation>
              <p className="text-appear max-w-lg text-[#808080] md:place-self-end md:text-right">
                Explore connected solutions designed around credibility, demand, and conversion.
              </p>
            </TextAppearAnimation>
            <RevealWrapper className="reveal-me mt-5 justify-self-end max-md:w-full md:mt-10">
              <ButtonComponentList className="flex justify-end max-md:justify-center" itemClassName="block">
                <ButtonComponent href="/services" variant="white">
                  Explore All
                </ButtonComponent>
              </ButtonComponentList>
            </RevealWrapper>
          </div>
        </div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
          {mergedItems.map((item, index) => {
            const cmsImage = cmsSection.items?.[index]?.image
            const image = cmsImage?.src ? cmsImage : { src: item.image ?? '' }
            return (
            <div key={item.number ?? item.title} className="relative">
              <RevealWrapper as="figure" className="reveal-me w-full">
                <CmsResponsiveImage
                  image={image}
                  alt={item.title}
                  sizes={CMS_IMAGE_SIZES.halfGrid}
                  width={image.width ?? 640}
                  height={image.height ?? 480}
                  className="h-auto w-full rounded-radius-md object-cover"
                />
              </RevealWrapper>
              <RevealWrapper className="reveal-me absolute inset-x-[5px] top-[22%] mx-auto max-w-[calc(100%-10px)] rounded-radius-md bg-backgroundBody px-6 pb-8 pt-6 dark:bg-dark sm:top-[38%] md:top-1/2 lg:top-3/4">
                <div className="mb-4 flex items-center justify-center gap-3">
                  <span className="font-instrument text-2xl italic leading-none">{item.number}</span>
                  <div className="blog-title">
                    <Link href={item.href}>
                      <h3 className="text-center text-[28px] font-normal lg:text-[34px] lg:leading-[1.05]">
                        {item.title}
                      </h3>
                    </Link>
                  </div>
                </div>
                <p className="mb-7 text-center text-[#808080]">{item.description}</p>
                <div className="flex justify-center">
                  <ButtonComponent href={item.href} variant="white" size="sm-v2">
                    Explore
                  </ButtonComponent>
                </div>
              </RevealWrapper>
            </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TravelBlogs
