'use client'

import { navbarBrandLogo } from '@/components/wow/nav/nav-brand-assets'
import { cn } from '@/utils/cn'

/** 85px tall at 1400px viewport; scales down on narrower screens (6.071vw). */
export const footerWatermarkLogoBoxClass =
  'relative h-[clamp(2.5rem,6.071428571vw,5.3125rem)] w-full overflow-hidden border-0 bg-transparent shadow-none'

export const footerWatermarkLogoImageClass =
  'absolute inset-0 block h-full w-full border-0 object-cover object-center opacity-20 shadow-none dark:opacity-10'

type WowSuperagencyLogoProps = {
  className?: string
  /** Footer watermark uses a large faint mark */
  variant?: 'default' | 'watermark'
  /** Division footer: use division SVGs instead of Superagency */
  brand?: {
    light: string
    dark: string
    alt?: string
  }
}

function LogoImage({
  src,
  className,
  alt,
}: {
  src: string
  className?: string
  alt: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks
    <img
      src={src}
      alt={alt}
      className={className}
      decoding="async"
    />
  )
}

export function WowSuperagencyLogo({
  className,
  variant = 'default',
  brand,
}: WowSuperagencyLogoProps) {
  const alt = brand?.alt ?? 'WOW Superagency'
  const lightSrc = brand?.light ?? navbarBrandLogo.light
  const darkSrc = brand?.dark ?? navbarBrandLogo.dark

  if (variant === 'watermark') {
    return (
      <div className={cn(footerWatermarkLogoBoxClass, className)}>
        <LogoImage
          src={lightSrc}
          alt={alt}
          className={cn(footerWatermarkLogoImageClass, 'dark:hidden')}
        />
        <LogoImage
          src={darkSrc}
          alt={alt}
          className={cn(footerWatermarkLogoImageClass, 'hidden dark:block')}
        />
      </div>
    )
  }

  const defaultSizeClass = 'h-5 w-auto max-w-full sm:h-6 md:h-8 2xl:h-10'
  const imageClass = cn('block object-contain object-left', className ?? defaultSizeClass)

  const logo = (
    <>
      <LogoImage src={lightSrc} alt={alt} className={cn(imageClass, 'dark:hidden')} />
      <LogoImage src={darkSrc} alt={alt} className={cn(imageClass, 'hidden dark:block')} />
    </>
  )

  return (
    <span className="inline-flex max-w-full shrink-0 items-center leading-none">{logo}</span>
  )
}
