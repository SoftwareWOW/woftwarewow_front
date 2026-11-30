'use client'

import { navbarBrandLogo } from '@/components/wow/nav/nav-brand-assets'
import { cn } from '@/utils/cn'

/** 85px logo height at 1400px viewport; scales down on narrower screens. */
export const footerWatermarkLogoHeightClass =
  'h-[clamp(2.5rem,6.071428571vw,5.3125rem)] w-auto max-w-full'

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
  const watermark = variant === 'watermark'
  const objectClass = watermark ? 'object-center' : 'object-left'
  const alt = brand?.alt ?? 'WOW Superagency'
  const lightSrc = brand?.light ?? navbarBrandLogo.light
  const darkSrc = brand?.dark ?? navbarBrandLogo.dark

  const defaultSizeClass = 'h-5 w-auto max-w-full sm:h-6 md:h-8 2xl:h-10'
  const imageClass = cn(
    'block object-contain',
    objectClass,
    watermark
      ? cn(footerWatermarkLogoHeightClass, 'opacity-20 dark:opacity-10')
      : (className ?? defaultSizeClass),
  )

  const logo = (
    <>
      <LogoImage src={lightSrc} alt={alt} className={cn(imageClass, 'dark:hidden')} />
      <LogoImage src={darkSrc} alt={alt} className={cn(imageClass, 'hidden dark:block')} />
    </>
  )

  if (watermark) {
    return (
      <div className={cn('flex w-full justify-center', className)}>{logo}</div>
    )
  }

  return (
    <span className="inline-flex max-w-full shrink-0 items-center leading-none">{logo}</span>
  )
}
