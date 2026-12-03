import Image from 'next/image'

/** Same glass plus as Superagency / Design FAQ — black bg knocks out via mix-blend-mode: screen. */
const FAQ_GLASS_PLUS = '/images/wow/faq/glassyicon1.png'

type FaqGlassIconsProps = {
  /** Lower the bottom-right icon (Design FAQ placement). */
  lowerRight?: boolean
}

/**
 * Decorative FAQ glass icons. Place inside a `relative` content-width wrapper
 * so they stay anchored when zooming out (not stuck to the viewport edges).
 */
export default function FaqGlassIcons({ lowerRight = true }: FaqGlassIconsProps) {
  return (
    <>
      {/* Decorative glass plus — top left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-6 top-2 z-0 w-[140px] select-none mix-blend-screen sm:-left-10 sm:top-0 sm:w-[200px] md:-left-12 md:w-[280px] lg:-left-16 lg:w-[340px] xl:w-[400px]"
      >
        <Image
          src={FAQ_GLASS_PLUS}
          alt=""
          width={400}
          height={400}
          className="h-auto w-full origin-center animate-faq-glass-float object-contain will-change-transform"
          priority={false}
        />
      </div>

      {/* Decorative glass plus — bottom right */}
      <div
        aria-hidden
        className={
          lowerRight
            ? 'pointer-events-none absolute -bottom-16 -right-6 z-0 w-[150px] select-none mix-blend-screen sm:-bottom-20 sm:-right-8 sm:w-[220px] md:-bottom-24 md:-right-10 md:w-[300px] lg:-bottom-40 lg:-right-20 lg:w-[380px] xl:w-[440px]'
            : 'pointer-events-none absolute -bottom-4 -right-6 z-0 w-[150px] select-none mix-blend-screen sm:-bottom-6 sm:-right-8 sm:w-[220px] md:-right-10 md:w-[300px] lg:-bottom-10 lg:-right-14 lg:w-[380px] xl:w-[440px]'
        }
      >
        <div className="origin-center rotate-[18deg]">
          <Image
            src={FAQ_GLASS_PLUS}
            alt=""
            width={440}
            height={440}
            className="h-auto w-full origin-center animate-faq-glass-float-alt object-contain will-change-transform"
            priority={false}
          />
        </div>
      </div>
    </>
  )
}
