import RevealWrapper from '@/components/animation/RevealWrapper'
import RevealWrapperV2 from '@/components/animation/RevealWrapperV2'
import TextAppearAnimation from '@/components/animation/TextAppearAnimation'
import ButtonComponent from '@/components/wow/shared/ButtonComponent'
import Link from '@/components/shared/SiteLink'
import { featuredProjects as DEFAULT_FEATUREDPROJECTS } from '../_data/projects'
import type { CmsPageProjectsSection } from '@/lib/strapi/mappers/page-sections'
import { mergeSectionHeader } from '@/lib/strapi/cms-section-props'

/** Layout: case-study/_components/Projects.tsx — alternating lg:flex-row layout, featured subset. */
type FeaturedWorkProps = Partial<CmsPageProjectsSection>

const DEFAULT_HEADER = {
  title: 'Selected work. Real challenges.',
  description:
    'A closer look at projects where strategy, creativity, and technology came together.',
}

const FeaturedWork = ({
  accentTitle,
  description = DEFAULT_HEADER.description,
  projects,
}: FeaturedWorkProps = {}) => {
  const header = mergeSectionHeader(
    { title: accentTitle ?? DEFAULT_HEADER.title, description },
    { title: accentTitle ?? DEFAULT_HEADER.title, description },
  )

  const displayProjects = projects?.length
    ? projects
        .filter((p) => p.thumbnail)
        .map((p, i) => ({
          slug: p.slug ?? String(i),
          title: p.title,
          description: p.description ?? '',
          image: p.thumbnail ?? '',
          alt: p.alt ?? p.title,
          client: p.client ?? '',
          industry: p.industry ?? '',
          serviceTags: p.serviceTags ?? [],
          tagline: p.tagline ?? p.description ?? '',
        }))
    : DEFAULT_FEATUREDPROJECTS


  return (
    <section>
      <div className="container mb-10 text-center md:mb-16">
        <TextAppearAnimation>
          <h2 className="text-appear">{header.title}</h2>
        </TextAppearAnimation>
        <TextAppearAnimation>
          <p className="text-appear mx-auto mt-4 max-w-2xl text-[#808080]">{header.description}</p>
        </TextAppearAnimation>
      </div>

      <div className="container flex flex-col gap-16 md:gap-20 lg:gap-24">
        {displayProjects.map((project, index) => (
          <RevealWrapperV2
            key={project.slug}
            className={`reveal-me group flex flex-col gap-8 lg:items-center lg:gap-10 ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
            }`}
          >
            <Link
              href={`/case-study/${project.slug}`}
              className="block flex-1 overflow-hidden rounded-radius-md"
            >
              <figure className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="aspect-[16/10] w-full object-cover transition-all duration-500 group-hover:scale-105"
                />
              </figure>
            </Link>

            <div className="flex flex-1 flex-col justify-center lg:max-w-md xl:max-w-lg">
              <p className="text-xs uppercase tracking-[0.2em] text-[#808080]">
                {project.client} · {project.industry}
              </p>
              <h3 className="mt-3 text-3xl md:text-4xl lg:text-[44px] lg:leading-[1.15]">{project.title}</h3>
              <p className="mt-3 flex flex-wrap gap-2 text-sm text-[#808080]">
                {project.serviceTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#808080] md:text-lg">{project.tagline}</p>
              <div className="mt-6">
                <ButtonComponent href={`/case-study/${project.slug}`} variant="secondary" size="sm">
                  View Case Study
                </ButtonComponent>
              </div>
            </div>
          </RevealWrapperV2>
        ))}
      </div>
    </section>
  )
}

export default FeaturedWork
