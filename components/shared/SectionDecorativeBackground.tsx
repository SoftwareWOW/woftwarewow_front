import AmbientGlow from '@/components/shared/AmbientGlow'

type SectionDecorativeBackgroundProps = {
  src?: string
  fallbackSrc?: string
  wrapperClassName?: string
  imgClassName?: string
}

/**
 * Decorative section/hero background.
 * CMS `src` still uses an image; default/fallback uses the shared CSS AmbientGlow.
 */
export default function SectionDecorativeBackground({
  src,
  fallbackSrc = '/images/hero-gradient-background.png',
  wrapperClassName = 'pointer-events-none absolute inset-0 -z-10',
  imgClassName = '-top-[10%] left-0 scale-50',
}: SectionDecorativeBackgroundProps) {
  // Only use the legacy image when CMS provides a real override (not the old default asset).
  const useImage = Boolean(src && src !== fallbackSrc && !src.includes('hero-gradient-background'))

  if (useImage && src) {
    return (
      <div className={wrapperClassName}>
        <img
          src={src}
          alt=""
          aria-hidden
          className={imgClassName}
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  return (
    <div className={wrapperClassName}>
      <AmbientGlow className="opacity-100" />
    </div>
  )
}
