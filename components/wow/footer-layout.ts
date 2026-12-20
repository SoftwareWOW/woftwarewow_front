import { footerSectionBgClass } from '@/components/wow/footer/footer-shell-styles'

/** Sticky footer reveal: main sits above fixed footer; content scrolls over it. */
export const stickyFooterClass = `footer-scroll-region relative z-0 w-full max-w-full ${footerSectionBgClass} transition-colors duration-300 lg:fixed lg:inset-x-0 lg:bottom-0 lg:max-h-[100dvh] lg:overflow-x-hidden lg:overflow-y-auto lg:overscroll-y-contain`

export const stickyFooterMainClass =
  'relative z-10 w-full max-w-full overflow-x-clip bg-backgroundBody pb-[calc(96px+env(safe-area-inset-bottom))] dark:bg-dark md:pb-0 lg:mb-[var(--sticky-footer-height,560px)]'

/** In-flow footer for Superagency and division pages. */
export const staticFooterClass = `relative z-0 w-full max-w-full ${footerSectionBgClass} transition-colors duration-300`

export const staticFooterMainClass =
  'relative z-10 w-full max-w-full overflow-x-clip bg-backgroundBody pb-[calc(96px+env(safe-area-inset-bottom))] dark:bg-dark md:pb-0'

/** Clears fixed WowNavbar on division routes — same rhythm as homepage WowHero. */
export const divisionFixedNavbarOffsetClass =
  'pt-[max(5.5rem,8vh)] md:pt-[max(5.5rem,6vh)]'

/** Social icon button — forces white glyph on button hover (beats global * text-black). */
export const footerSocialLinkClass =
  'footer-social-link group flex size-9 items-center justify-center rounded-full border border-[#e5e5e5] transition-colors duration-300 hover:border-[#8b7cff] hover:bg-[#8b7cff] sm:size-10 dark:border-white/10 dark:hover:border-[#b794f4] dark:hover:bg-[#b794f4]'
