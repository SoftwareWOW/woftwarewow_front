'use client'

import AmbientGlow from '@/components/shared/AmbientGlow'

interface PropsType {
  scale?: boolean
  /** Optional CMS / custom image override — kept for pages that pass a photo background. */
  backgroundSrc?: string
}

/**
 * Ambient hero/process glow.
 * Default: CSS indigo/mauve radial glow (no old teal/orange image).
 * When `backgroundSrc` is set, falls back to a blurred image for CMS overrides.
 */
const HeroGradientAnimation = ({ scale = false, backgroundSrc }: PropsType) => {
  if (backgroundSrc) {
    return (
      <div
        className={`pointer-events-none absolute left-0 top-0 -z-10 h-full w-full blur-[50px] ${
          scale ? 'scale-75' : 'scale-100'
        }`}
      >
        <img
          src={backgroundSrc}
          alt=""
          aria-hidden
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      </div>
    )
  }

  return <AmbientGlow scale={scale} />
}

export default HeroGradientAnimation
