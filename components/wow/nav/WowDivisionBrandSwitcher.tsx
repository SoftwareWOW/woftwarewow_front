'use client'

import {
  divisionBrandLogos,
  divisionHrefs,
  type DivisionId,
} from '@/components/wow/nav/nav-brand-assets'
import { WowSuperagencyLogo } from '@/components/wow/nav/WowSuperagencyLogo'
import { Link, useRouter } from '@/i18n/navigation'
import { cn } from '@/utils/cn'
import { Check, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

/** Canonical switcher order — all public divisions. */
export const DIVISION_SWITCHER_ORDER: readonly DivisionId[] = [
  'softwareWow',
  'wowMarketing',
  'wowDesign',
  'wowIntelligence',
  'wowSocial',
  'wowAccelerate',
  'wowWebsites',
  'wowImpact',
  'wowHost',
  'wowHub',
  'wowEvents',
] as const

const DIVISION_SWITCHER_LABELS: Record<DivisionId, string> = {
  softwareWow: 'SoftwareWOW',
  wowMarketing: 'WOW Marketing',
  wowDesign: 'WOW Design',
  wowIntelligence: 'WOW Intelligence',
  wowSocial: 'WOW Social',
  wowAccelerate: 'WOW Accelerate',
  wowWebsites: 'WOW Websites',
  wowImpact: 'WOW Impact',
  wowHost: 'WOW Host',
  wowHub: 'WOW Hub',
  wowEvents: 'WOW Events',
}

type PendingTarget =
  | { kind: 'superagency'; href: '/' }
  | { kind: 'division'; id: DivisionId; href: string }

type WowDivisionBrandSwitcherProps = {
  divisionId: DivisionId
  homeHref: string
  logo: { light: string; dark: string }
  logoAlt: string
  /** Called when browse/confirm opens or closes (e.g. close mega menu). */
  onOpenChange?: (open: boolean) => void
  /** True while X / check confirmation is showing — parent can hide nav pills + CTA. */
  onConfirmingChange?: (confirming: boolean) => void
  className?: string
}

/** Match header action-button height so the switcher never grows the nav bar. */
const switcherHeightClass = 'h-[52px] md:h-[56px] lg:h-[65px] xl:h-[79px]'

const rowHeightClass = 'h-[26px] md:h-[28px] lg:h-[32px] xl:h-[38px]'

const confirmBtnClass =
  'group flex shrink-0 items-center justify-center rounded-radius-sm transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 size-[52px] md:size-[56px] lg:size-[65px] xl:size-[79px]'

const markClass =
  'h-[14px] w-auto max-w-full object-contain object-left md:h-[15px] lg:h-[16px] xl:h-[18px]'

function DivisionMark({
  id,
  className,
  faded = false,
}: {
  id: DivisionId
  className?: string
  faded?: boolean
}) {
  const light = divisionBrandLogos.light[id]
  const dark = divisionBrandLogos.dark[id]
  if (!light || !dark) return null

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
      <img
        src={light}
        alt=""
        aria-hidden
        className={cn(markClass, 'dark:hidden', faded && 'opacity-45', className)}
        decoding="async"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
      <img
        src={dark}
        alt=""
        aria-hidden
        className={cn(markClass, 'hidden dark:block', faded && 'opacity-45', className)}
        decoding="async"
      />
    </>
  )
}

function ParentCompanyRow({ className }: { className?: string }) {
  return (
    <div className={cn('flex min-w-0 items-center gap-2', className)}>
      <WowSuperagencyLogo
        className={cn(markClass, 'max-w-[min(100%,9.5rem)] shrink-0 xl:max-w-[11rem]')}
      />
      <span className="shrink-0 font-outfit text-[9px] font-light leading-none tracking-[0.02em] text-black/45 dark:text-[#808080] md:text-[10px]">
        Parent Company
      </span>
    </div>
  )
}

export default function WowDivisionBrandSwitcher({
  divisionId,
  homeHref,
  logo,
  logoAlt,
  onOpenChange,
  onConfirmingChange,
  className,
}: WowDivisionBrandSwitcherProps) {
  const router = useRouter()
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const coarsePointerRef = useRef(false)

  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState<PendingTarget | null>(null)
  const confirming = pending !== null

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const closeSwitcher = useCallback(() => {
    clearCloseTimer()
    setOpen(false)
    setPending(null)
    onOpenChange?.(false)
    onConfirmingChange?.(false)
  }, [clearCloseTimer, onConfirmingChange, onOpenChange])

  const openSwitcher = useCallback(() => {
    clearCloseTimer()
    setOpen(true)
    onOpenChange?.(true)
  }, [clearCloseTimer, onOpenChange])

  const scheduleClose = useCallback(() => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      setOpen(false)
      setPending(null)
      onOpenChange?.(false)
      onConfirmingChange?.(false)
    }, 280)
  }, [clearCloseTimer, onConfirmingChange, onOpenChange])

  useEffect(() => {
    setMounted(true)
    coarsePointerRef.current = window.matchMedia('(hover: none)').matches
    return () => clearCloseTimer()
  }, [clearCloseTimer])

  useEffect(() => {
    onConfirmingChange?.(confirming)
  }, [confirming, onConfirmingChange])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      if (pending) {
        setPending(null)
        onConfirmingChange?.(false)
      } else {
        closeSwitcher()
      }
    }

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (rootRef.current?.contains(target)) return
      closeSwitcher()
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
    }
  }, [closeSwitcher, onConfirmingChange, open, pending])

  useEffect(() => {
    if (!open || confirming) return
    const el = scrollRef.current
    if (!el) return

    const onWheel = (event: WheelEvent) => {
      event.stopPropagation()
      event.preventDefault()
      el.scrollTop += event.deltaY
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [confirming, open])

  const handleSelectSuperagency = () => {
    setPending({ kind: 'superagency', href: '/' })
    onConfirmingChange?.(true)
  }

  const handleSelectDivision = (id: DivisionId) => {
    if (id === divisionId) {
      closeSwitcher()
      return
    }
    setPending({ kind: 'division', id, href: divisionHrefs[id] })
    onConfirmingChange?.(true)
  }

  const handleConfirm = () => {
    if (!pending) return
    const href = pending.href
    closeSwitcher()
    router.push(href)
  }

  const handleCancelPending = () => {
    setPending(null)
    onConfirmingChange?.(false)
  }

  const isInteractive = open || confirming

  return (
    <div
      ref={rootRef}
      className={cn(
        'relative z-[1001] flex min-w-0 items-center',
        confirming
          ? 'min-w-0 flex-1 gap-3 md:gap-4 lg:gap-6'
          : open
            ? 'shrink ps-2 md:w-[220px] md:ps-3 lg:w-[260px] lg:ps-5 xl:w-[300px]'
            : 'shrink ps-2 md:w-[150px] md:ps-3 lg:w-[200px] lg:ps-5',
        className,
      )}
      onMouseEnter={() => {
        clearCloseTimer()
        if (!confirming) openSwitcher()
      }}
      onMouseLeave={() => {
        if (!confirming) scheduleClose()
      }}
    >
      {!isInteractive ? (
        <Link
          href={homeHref}
          className="flex min-w-0 items-center"
          aria-label={logoAlt}
          aria-haspopup="listbox"
          onFocus={() => {
            if (mounted) openSwitcher()
          }}
          onClick={(event) => {
            if (coarsePointerRef.current) {
              event.preventDefault()
              openSwitcher()
            }
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
          <img
            className="h-[20px] w-auto max-w-[calc(100vw-96px)] dark:hidden"
            src={logo.light}
            alt={logoAlt}
            width={200}
            height={24}
            decoding="async"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
          <img
            className="hidden h-[20px] w-auto max-w-[calc(100vw-96px)] dark:block"
            src={logo.dark}
            alt=""
            width={200}
            height={24}
            decoding="async"
          />
        </Link>
      ) : confirming && pending ? (
        <>
          <button
            type="button"
            className={cn(
              'flex min-w-0 flex-col justify-center gap-1.5 rounded-radius-sm border border-black/10 bg-black/[0.03] px-3 py-1.5 text-left dark:border-white/10 dark:bg-white/[0.06] md:gap-2 md:px-4 lg:min-w-[220px] xl:min-w-[260px]',
              switcherHeightClass,
            )}
            aria-label="Change selected division"
            onClick={handleCancelPending}
          >
            <ParentCompanyRow />
            {pending.kind === 'division' ? (
              <DivisionMark id={pending.id} faded />
            ) : (
              <span className="font-outfit text-[10px] font-light text-black/40 dark:text-white/40 md:text-[11px]">
                WOW Superagency
              </span>
            )}
          </button>

          <p className="hidden shrink-0 font-outfit text-[11px] font-light uppercase tracking-[0.16em] text-black/55 dark:text-white/80 sm:block md:text-xs lg:text-sm lg:tracking-[0.2em]">
            Visit there?
          </p>

          <div className="ms-auto flex shrink-0 items-center gap-2 md:gap-3">
            <button
              type="button"
              className={cn(
                confirmBtnClass,
                'border border-black/15 bg-white text-black hover:bg-black/5 dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:bg-white/5',
              )}
              aria-label="Cancel division switch"
              onClick={handleCancelPending}
            >
              <X className="size-6 !stroke-current md:size-7 lg:size-8 xl:size-9" strokeWidth={2} aria-hidden />
            </button>
            <button
              type="button"
              className={cn(confirmBtnClass, 'bg-primary text-white hover:bg-primary/80')}
              aria-label="Confirm and visit selected division"
              onClick={handleConfirm}
            >
              <Check className="size-6 !stroke-white md:size-7 lg:size-8 xl:size-9" strokeWidth={2.5} aria-hidden />
            </button>
          </div>
        </>
      ) : (
        <div
          className={cn('relative w-full min-w-0 overflow-hidden', switcherHeightClass)}
          role="listbox"
          aria-label="Switch WOW division"
          aria-owns={listId}
          data-nav-scroll-lock-exempt
        >
          <div
            ref={scrollRef}
            id={listId}
            data-nav-scroll-lock-exempt
            className="h-full overflow-y-scroll overscroll-contain [scrollbar-gutter:stable] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, #000 14%, #000 70%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, #000 14%, #000 70%, transparent 100%)',
            }}
          >
            <button
              type="button"
              role="option"
              aria-label="WOW Superagency, Parent Company"
              aria-selected={false}
              className={cn('flex w-full items-center px-0', rowHeightClass)}
              onClick={handleSelectSuperagency}
            >
              <ParentCompanyRow />
            </button>

            {DIVISION_SWITCHER_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                role="option"
                aria-label={DIVISION_SWITCHER_LABELS[id]}
                aria-selected={id === divisionId}
                className={cn('flex w-full items-center px-0', rowHeightClass)}
                onClick={() => handleSelectDivision(id)}
              >
                <DivisionMark id={id} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export type { WowDivisionBrandSwitcherProps }
