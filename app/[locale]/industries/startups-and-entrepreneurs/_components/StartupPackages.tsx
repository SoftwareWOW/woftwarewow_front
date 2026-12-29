import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'
import type { CmsPackageListSection } from '@/lib/strapi/mappers/page-sections'
import { mergePackageListItems, mergeSectionHeader } from '@/lib/strapi/cms-section-props'

const packages = [
  {
    index: '01',
    title: 'Startup & Launch Package',
    description:
      'Strategy, branding, digital presence, launch support, and essential business systems brought into one coordinated package.',
    href: '/packages/startup-launch',
    image: '/images/wow/LandingPageNaveBare/Startup%20laiunch%202.svg',
    button: 'View Startup & Launch',
  },
  {
    index: '02',
    title: 'Brand Authority',
    description:
      'Build a stronger identity, positioning, and presence that makes a young business look established and trustworthy.',
    href: '/packages/brand-authority',
    image: '/images/wow/LandingPageNaveBare/Branding%20%26%20Creative%202.svg',
    button: 'Explore Brand Authority',
  },
  {
    index: '03',
    title: 'Website Growth Engine',
    description:
      'Turn your website into more than an online presence with better strategy, conversion, performance, and growth foundations.',
    href: '/packages/website-growth-engine',
    image: '/images/wow/LandingPageNaveBare/Website%201%202.svg',
    button: 'Explore Website Growth Engine',
  },
]

/** Layout: Home-20 PortfolioV6 — overlapping image + card rows. Bottom CTA omitted. */
type StartupPackagesProps = Partial<CmsPackageListSection>

const StartupPackages = ({
  eyebrow = 'Startup Solutions',
  title,
  accentTitle,
  description,
  items,
}: StartupPackagesProps = {}) => {
  const header = mergeSectionHeader({ eyebrow, title, accentTitle, description }, { eyebrow, title, accentTitle, description })
  const displayPackages = mergePackageListItems(packages, items ? { items } : null)

  return (
    <section aria-labelledby="startup-packages-heading">
      <div className="container">
        <div className="text-center">
          <RevealWrapper className="mb-3 flex justify-center">
            <SectionLabel>{header.eyebrow}</SectionLabel>
          </RevealWrapper>
          <TextAppearAnimation>
            <h2 id="startup-packages-heading" className="text-appear mb-3 text-center">
              From concept to <InstrumentText>company.</InstrumentText>
            </h2>
          </TextAppearAnimation>
          <TextAppearAnimation>
            <p className="text-appear mx-auto mb-10 max-w-[770px] text-[#808080] lg:mb-20">
              Get the capabilities you need without managing five different agencies, freelancers, and technology
              partners.
            </p>
          </TextAppearAnimation>
        </div>

        <div className="mb-[60px] space-y-[30px]">
          {displayPackages.map((item) => (
            <RevealWrapper
              key={item.href}
              className="underline-hover-effect reveal-me group relative flex w-full flex-col items-center lg:flex-row"
            >
              <figure className="-z-30 w-full max-w-[870px] overflow-hidden rounded-radius-md">
                <Link href={item.href} className="block" aria-label={`View ${item.title}`}>
                  <Image
                    src={item.image}
                    width={870}
                    height={580}
                    className="h-full w-full rounded-radius-md transition-all duration-500 group-hover:rotate-3 group-hover:scale-125"
                    alt={item.title}
                  />
                </Link>
              </figure>

              <div className="z-30 w-full rounded-radius-sm border border-black/10 bg-backgroundBody p-[30px] dark:border-white/10 dark:bg-dark max-md:-mt-5 lg:absolute lg:right-0 lg:max-w-[570px]">
                <p className="mb-3.5 text-sm font-normal uppercase leading-6 tracking-[3px] text-black dark:text-white">
                  {item.index}
                </p>
                <div className="blog-title mb-3.5 lg:mb-5">
                  <Link href={item.href} aria-label={`View ${item.title}`}>
                    <h3 className="text-[25px] md:text-3xl lg:text-4xl lg:leading-[1.2] lg:tracking-[-0.72px]">
                      {item.title}
                    </h3>
                  </Link>
                </div>
                <p className="mb-10 text-base font-normal leading-[25.6px] tracking-[0.32px] text-black/70 dark:text-backgroundBody/70">
                  {item.description}
                </p>

                <ButtonComponentList className="flex" itemClassName="block">
                  <ButtonComponent href={item.href} variant="white" ariaLabel={item.button}>
                    {item.button}
                  </ButtonComponent>
                </ButtonComponentList>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StartupPackages
