import { cn } from '@/utils/cn'

const iconSvgClass =
  'inline-block size-7 shrink-0 !text-white md:size-8 lg:size-9 xl:size-10 [&_*]:!text-white'

/** Fixed white — menu buttons use `currentColor` strokes; global `text-black` would turn them black in light mode. */
const menuIconWhite = '#ffffff'

const strokeWhite = {
  stroke: menuIconWhite,
  fill: 'none' as const,
}

/** Globe — stroke only (avoids Lucide circle fill overrides on primary buttons). */
export function NavbarLanguageMenuIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(iconSvgClass, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="9" {...strokeWhite} strokeWidth="1.5" />
      <path d="M3 12h18" {...strokeWhite} strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"
        {...strokeWhite}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Headset + chat bubble with face (outline). */
export function NavbarAiMenuIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(iconSvgClass, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.5 10.25V9.25a6.5 6.5 0 0 1 13 0v1"
        {...strokeWhite}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4 10.75v4.25a1.25 1.25 0 0 0 1.25 1.25h1.25v-5.75H4Z"
        {...strokeWhite}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 10.75v4.25a1.25 1.25 0 0 1-1.25 1.25h-1.25v-5.75H20Z"
        {...strokeWhite}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 13h8a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2h-2.75l-2 1.75V20.5H8a2 2 0 0 1-2-2v-3.5a2 2 0 0 1 2-2Z"
        {...strokeWhite}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10.25" cy="16.75" r="0.6" fill={menuIconWhite} stroke="none" />
      <circle cx="13.75" cy="16.75" r="0.6" fill={menuIconWhite} stroke="none" />
      <path
        d="M9.75 18.35c.45.5 1.1.75 2.25.75s1.8-.25 2.25-.75"
        {...strokeWhite}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function NavbarParentHomeIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn(iconSvgClass, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        {...strokeWhite}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}