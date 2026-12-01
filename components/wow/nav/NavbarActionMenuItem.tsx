import { cn } from '@/utils/cn'
import type { ReactNode } from 'react'

type NavbarActionMenuItemProps = {
  hint: string
  children: ReactNode
  className?: string
}

export function NavbarActionMenuItem({ hint, children, className }: NavbarActionMenuItemProps) {
  return (
    <div className={cn('group/action relative flex justify-end', className)}>
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 z-10 mr-2 -translate-y-1/2 whitespace-nowrap rounded-radius-sm border border-[#1515151A] bg-white px-2.5 py-1.5 font-outfit text-xs font-light lowercase text-secondary opacity-0 shadow-sm transition-opacity duration-200 group-hover/action:opacity-100 dark:border-[#EDF0F51A] dark:bg-dark dark:text-[#F2F2F2]"
      >
        {hint}
      </span>
      {children}
    </div>
  )
}