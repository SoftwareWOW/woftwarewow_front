import RevealWrapper from '@/components/animation/RevealWrapper'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent, { ButtonComponentList } from '@/components/wow/shared/ButtonComponent'
import InstrumentText from '@/components/wow/shared/InstrumentText'
import SectionLabel from '@/components/wow/shared/SectionLabel'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'

type Project = {
  category: string
  year: string
  title: string
  href: string
  image: string
}

type BrandIdentityWorkSectionProps = {
  eyebrow: string
  /** Single-line title (used when titleLine1 is not set). */
  title?: string
  /** Optional split title — MarketingPortfolioSection pattern (line1 / line2 + accent / optional line3). */
  titleLine1?: string
  titleLine2?: string
  titleAccent?: string
  titleLine3?: string
  description: string
  ctaLabel: string
  ctaHref: string
  projects: ReadonlyArray<Project>
}

/** 64px at 1400px viewport; scales down below, capped above. */
const HEADING_SIZE_CLASS =
  'text-[length:clamp(1.5rem,4.571428571vw,4rem)] leading-[1.15] tracking-[-0.03em]'

const PORTFOLIO_IMAGE_HEIGHT = 'h-[clamp(10rem,30.929vw,433px)]'

function ProjectCard({ project }: { project: Project }) {
  return (
    <RevealWrapper className="reveal-me group">
      <Link href={project.href} className="block">
        <figure className="relative mb-5 overflow-hidden rounded-radius-md bg-dark/5 dark:bg-dark">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background: 'radial-gradient(circle at 50% 60%, rgba(99, 91, 255, 0.35) 0%, transparent 65%)',
            }}
          />
          <div className={`relative w-full ${PORTFOLIO_IMAGE_HEIGHT}`}>
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </figure>
        <div className="mb-2 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.12em] text-[#808080]">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="text-2xl leading-tight md:text-3xl lg:text-4xl">{project.title}</h3>
      </Link>
    </RevealWrapper>
  )
}

/** Layout: wowmarketing MarketingPortfolioSection — split header, 2-col projects. */
export default function BrandIdentityWorkSection({
  eyebrow,
  title,
  titleLine1,
  titleLine2,
  titleAccent,
  titleLine3,
  description,
  ctaLabel,
  ctaHref,
  projects,
}: BrandIdentityWorkSectionProps) {
  const useSplitTitle = titleLine1 != null

  return (
    <section className="bg-background transition-colors duration-300 dark:bg-background">
      <div className="container">
        <div className="mb-12 lg:mb-16">
          <RevealWrapper className="mb-3">
            <SectionLabel>{eyebrow}</SectionLabel>
          </RevealWrapper>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
            <div className="max-w-3xl">
              <TextAppearAnimation>
                <h2 className={`text-appear ${HEADING_SIZE_CLASS}`}>
                  {useSplitTitle ? (
                    <>
                      {titleLine1}
                      <br />
                      {titleLine2 ? `${titleLine2} ` : null}
                      {titleAccent ? (
                        <InstrumentText className="whitespace-nowrap">{titleAccent}</InstrumentText>
                      ) : null}
                      {titleLine3 ? (
                        <>
                          <br />
                          {titleLine3}
                        </>
                      ) : null}
                    </>
                  ) : (
                    <>
                      {title}
                      {titleAccent ? (
                        <>
                          <br />
                          <InstrumentText>{titleAccent}</InstrumentText>
                        </>
                      ) : null}
                    </>
                  )}
                </h2>
              </TextAppearAnimation>
            </div>
            <div className="w-full max-w-md shrink-0">
              <RevealWrapper className="reveal-me">
                <p className="text-base leading-relaxed text-[#808080] md:text-lg lg:text-right">
                  {description}
                </p>
              </RevealWrapper>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <RevealWrapper className="reveal-me mt-10 flex justify-center md:mt-14">
          <ButtonComponentList>
            <ButtonComponent href={ctaHref} variant="secondary">
              {ctaLabel}
            </ButtonComponent>
          </ButtonComponentList>
        </RevealWrapper>
      </div>
    </section>
  )
}
