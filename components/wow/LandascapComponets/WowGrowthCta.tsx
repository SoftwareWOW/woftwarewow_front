'use client'

import RevealWrapper from '@/components/animation/RevealWrapper'
import Image from 'next/image'
import bigArrowIcon from '@/public/images/icons/big-arrow-Icon-dark.svg'
import { useContactDialogOptional } from '../shared/ContactDialogProvider'
import InstrumentText from '../shared/InstrumentText'

interface WowGrowthCtaProps {
  /**
   * @deprecated Prefer `leadingText` + `instrumentText`.
   * Kept for existing pages: first line / leading phrase.
   */
  accentText?: string
  /**
   * @deprecated Prefer `leadingText` + `instrumentText`.
   * Kept for existing pages: second line / trailing phrase.
   */
  mainText?: string
  /** Normal page font portion (e.g. "Have an idea? Let’s get it "). */
  leadingText?: string
  /** Instrument italic portion (e.g. "launched."). */
  instrumentText?: string
  ariaLabel?: string
  /**
   * Which of the legacy accent/main fields uses Instrument italic.
   * Ignored when `leadingText` + `instrumentText` are provided.
   */
  instrumentTarget?: 'accent' | 'main'
  /** Overrides default `.container` width (e.g. event detail 1320px column). */
  innerClassName?: string
  sectionClassName?: string
}

const WowGrowthCta = ({
  accentText = '',
  mainText = '',
  leadingText,
  instrumentText,
  ariaLabel = '',
  instrumentTarget = 'accent',
  innerClassName,
  sectionClassName,
}: WowGrowthCtaProps) => {
  const innerLayout =
    innerClassName ??
    'container flex flex-col items-center justify-center gap-y-10 sm:justify-between md:flex-row md:items-center md:gap-x-10 lg:gap-x-16 xl:gap-x-20'
  // Callers that already set horizontal padding (event detail) keep their own inset.
  const sectionInset = sectionClassName && /\bpx-/.test(sectionClassName) ? '' : 'xl:px-4'
  const contactDialog = useContactDialogOptional()
  const instrumentClassName = 'max-md:mr-3 text-[length:inherit] sm:max-md:mr-4 xl:text-[100px]'

  const handleOpenContact = () => {
    contactDialog?.open()
  }

  const useExplicitInstrumentPair =
    typeof leadingText === 'string' && typeof instrumentText === 'string'

  return (
    <section
      className={`relative bg-background pb-5 transition-colors duration-300 dark:bg-background sm:pb-10 md:pb-15 lg:pb-20${sectionInset ? ` ${sectionInset}` : ''}${sectionClassName ? ` ${sectionClassName}` : ''}`}
    >
      <div className={innerLayout}>
        <RevealWrapper
          as="h2"
          className="reveal-me min-w-0 flex-1 text-[clamp(1.75rem,5.5vw,6rem)] font-light leading-[1.15] tracking-[-0.03em] sm:leading-[1.1] lg:tracking-[-2.88px]"
        >
          {useExplicitInstrumentPair ? (
            <>
              {leadingText}
              <br className="hidden md:block" />
              <InstrumentText className={instrumentClassName}>{instrumentText}</InstrumentText>
            </>
          ) : (
            <>
              {instrumentTarget === 'accent' ? (
                <InstrumentText className={instrumentClassName}>{accentText}</InstrumentText>
              ) : (
                accentText
              )}

              <br className="hidden md:block" />

              {instrumentTarget === 'main' ? (
                <InstrumentText className={instrumentClassName}>{mainText}</InstrumentText>
              ) : (
                mainText
              )}
            </>
          )}
        </RevealWrapper>

        <button
          type="button"
          onClick={handleOpenContact}
          aria-label={ariaLabel}
          className="shrink-0 cursor-pointer border-0 bg-transparent p-0"
        >
          <RevealWrapper className="reveal-me group h-28 w-28 overflow-hidden rounded-radius-sm bg-secondary p-3 dark:bg-primary sm:h-36 sm:w-36 sm:p-4 md:h-44 md:w-44 md:p-5 lg:h-[230px] lg:w-[230px]">
            <figure className="relative h-full w-full rounded-radius-sm bg-primary dark:bg-secondary">
              <Image
                src={bigArrowIcon}
                alt=""
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 inline -translate-x-1/2 -translate-y-1/2 opacity-100 transition-all duration-500 group-hover:-translate-y-28 group-hover:translate-x-9 group-hover:opacity-0 max-lg:scale-75"
              />

              <Image
                src={bigArrowIcon}
                alt=""
                aria-hidden="true"
                className="absolute -left-2 top-full inline -translate-x-1/2 -translate-y-1/2 opacity-0 transition-all duration-500 group-hover:-translate-y-[105px] group-hover:translate-x-[48%] group-hover:opacity-100 max-lg:scale-75 md:group-hover:-translate-y-32 md:group-hover:translate-x-[80%]"
              />
            </figure>
          </RevealWrapper>
        </button>
      </div>
    </section>
  )
}

export default WowGrowthCta
