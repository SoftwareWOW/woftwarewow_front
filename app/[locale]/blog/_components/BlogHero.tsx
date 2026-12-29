import RevealWrapper from '@/components/animation/RevealWrapper'
import { ArrowDownRight } from 'lucide-react'
import Image from 'next/image'
import Link from '@/components/shared/SiteLink'

export type BlogHeroPost = {
  slug: string
  title: string
  description: string
  date: string
  featureImage?: string
  thumbnail?: string
  tags?: string | string[]
  author?: {
    name: string
    avatar: string
  }
}

type BlogHeroProps = {
  blog: BlogHeroPost
  imageSrc?: string
}

function normalizeTags(tags?: string | string[]) {
  if (!tags) return []

  if (Array.isArray(tags)) {
    return tags.filter(Boolean)
  }

  return tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export default function BlogHero({ blog, imageSrc }: BlogHeroProps) {
  const tags = normalizeTags(blog.tags)
  const heroImage = imageSrc || blog.featureImage || blog.thumbnail

  return (
    <section className="bg-backgroundBody px-4 pt-28 transition-colors duration-300 dark:bg-dark sm:px-8 sm:pt-32 md:px-16 lg:px-[200px] lg:pt-36">
      <div className="mx-auto w-full max-w-[1320px]">
        {heroImage ? (
          <RevealWrapper>
            <Link href={`/blog/${blog.slug}`} className="group block">
              <figure className="relative overflow-hidden rounded-radius-md">
                {/* HERO IMAGE */}
                <div className="relative aspect-[16/9] w-full sm:aspect-[2/1] lg:aspect-[1320/523]">
                  <Image
                    src={heroImage}
                    alt={blog.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                {/* BOTTOM-RIGHT NOTCHED BUTTON AREA */}
                <div
                  className="
                    absolute
                    bottom-0
                    right-0
                    z-10
                    rounded-tl-[10px]
                    bg-backgroundBody
                    p-3
                    transition-colors
                    duration-300
                    dark:bg-dark
                    sm:p-4
                  "
                >
                  {/* TOP-RIGHT INVERTED CORNER */}
                  <span
                    aria-hidden
                    className="
                      pointer-events-none
                      absolute
                      right-0
                      top-[-10px]
                      h-[10px]
                      w-[10px]
                      bg-backgroundBody
                      dark:bg-dark
                      [mask-image:radial-gradient(circle_at_0_0,transparent_0,transparent_10px,#000_10.5px)]
                      [-webkit-mask-image:radial-gradient(circle_at_0_0,transparent_0,transparent_10px,#000_10.5px)]
                    "
                  />

                  {/* BOTTOM-LEFT INVERTED CORNER */}
                  <span
                    aria-hidden
                    className="
                      pointer-events-none
                      absolute
                      bottom-0
                      left-[-10px]
                      h-[10px]
                      w-[10px]
                      bg-backgroundBody
                      dark:bg-dark
                      [mask-image:radial-gradient(circle_at_0_0,transparent_0,transparent_10px,#000_10.5px)]
                      [-webkit-mask-image:radial-gradient(circle_at_0_0,transparent_0,transparent_10px,#000_10.5px)]
                    "
                  />

                  {/* PURPLE BUTTON */}
                  <div
                    className="
                      flex
                      size-14
                      items-center
                      justify-center
                      rounded-[5px]
                      bg-primary
                      transition-transform
                      duration-300
                      group-hover:scale-105
                      sm:size-16
                      lg:size-[72px]
                    "
                  >
                    <ArrowDownRight
                      className="size-6 !stroke-white !text-white sm:size-7"
                      strokeWidth={1.75}
                      color="#ffffff"
                    />
                  </div>
                </div>
              </figure>
            </Link>
          </RevealWrapper>
        ) : null}

        <RevealWrapper className="mt-10 lg:mt-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
            <h1 className="max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.15] tracking-[-0.02em] text-secondary dark:text-backgroundBody">
              {blog.title}
            </h1>

            {tags.length > 0 ? (
              <ul className="flex max-w-md flex-wrap justify-start gap-2 lg:justify-end">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-secondary/15 bg-background px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-secondary/70 dark:border-dark dark:bg-background dark:text-dark-100"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <p className="mt-5 max-w-4xl text-base leading-relaxed text-muted dark:text-dark-100 sm:text-lg">
            {blog.description}
          </p>
        </RevealWrapper>
      </div>
    </section>
  )
}