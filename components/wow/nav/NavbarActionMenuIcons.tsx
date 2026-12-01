import { cn } from '@/utils/cn'

const base =
  'inline-block size-7 shrink-0 text-white md:size-8 lg:size-9 xl:size-10'

export function NavbarActionArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      className={cn(base, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 17L17 7M17 7H9M17 7V15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Sun + moon combined (theme toggle). */
export function NavbarThemeCycleIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      className={cn(base, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M3 12h2M19 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M15.5 5.5C14 8 14 10 15.5 12.5C17 15 17 17 15.5 19.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Language / translate (G + 文). */
export function NavbarLanguageIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      className={cn(base, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="4"
        y="6"
        width="11"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <text
        x="7.5"
        y="15"
        fill="currentColor"
        fontSize="7"
        fontFamily="system-ui,sans-serif"
        fontWeight="500"
      >
        G
      </text>
      <rect
        x="11"
        y="4"
        width="9"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <text
        x="13.5"
        y="12.5"
        fill="currentColor"
        fontSize="7"
        fontFamily="system-ui,sans-serif"
        fontWeight="500"
      >
        文
      </text>
    </svg>
  )
}

/** Support / chat with headset. */
export function NavbarSupportChatIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      className={cn(base, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 9a7 7 0 0 1 14 0v5a2 2 0 0 1-2 2h-1.5l-2.5 3v-3H9a2 2 0 0 1-2-2V9Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 12.5h.01M12 12.5h.01M15.5 12.5h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 9.5c0-1 .8-2.2 2.2-2.5M16 9.5c0-1-.8-2.2-2.2-2.5"
        stroke="currentColor"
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
      fill="none"
      className={cn(base, className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}