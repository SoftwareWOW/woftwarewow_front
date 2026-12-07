'use client'

import {
  DIVISION_LOGO_VIEWBOX_HEIGHT,
  DIVISION_WOW_ALIGN_REF_X,
  divisionBrandLogos,
  divisionHrefs,
  divisionWowMarkOriginX,
  type DivisionId,
} from '@/components/wow/nav/nav-brand-assets'
import { WowSuperagencyLogo } from '@/components/wow/nav/WowSuperagencyLogo'
import {
  WheelPicker,
  WheelPickerWrapper,
  type WheelPickerOption,
} from '@/components/wheel-picker'
import { getPathname, Link } from '@/i18n/navigation'
import { cn } from '@/utils/cn'
import { useLenis } from 'lenis/react'
import { Check, X } from 'lucide-react'
import { useLocale } from 'next-intl'
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react'

const SUPERAGENCY_VALUE = 'superagency'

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

/** Match header action-button height so the switcher never grows the nav bar (desktop). */
const switcherHeightClass = 'h-[52px] md:h-[56px] lg:h-[65px] xl:h-[79px]'

/** Tall enough for previous + active + next logo rows in the wheel. */
const wheelViewportClass = 'h-[72px] md:h-[78px] lg:h-[84px] xl:h-[90px]'

const confirmBtnClass =
  'group flex shrink-0 items-center justify-center rounded-radius-sm transition-colors duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 size-[44px] md:size-[56px] lg:size-[65px] xl:size-[79px]'

/** Header division logo (idle link) — also used for wheel items so hover size matches. */
const idleDivisionLogoClass =
  'block h-[22px] w-auto max-w-[calc(100vw-96px)] object-contain object-left md:h-[23px] lg:h-[24px]'

const markClass =
  'block h-[17px] w-auto max-w-full object-contain object-left md:h-[18px] lg:h-[19px] xl:h-[20px]'

const markAlignVarsClass =
  '[--mark-h:17px] md:[--mark-h:18px] lg:[--mark-h:19px] xl:[--mark-h:20px]'

const idleMarkAlignVarsClass =
  '[--mark-h:22px] md:[--mark-h:23px] lg:[--mark-h:24px]'

const markImgAlignClass =
  '[margin-inline-start:calc(var(--wow-align-ratio,0)*-1*var(--mark-h))]'

function divisionWowAlignRatio(id: DivisionId): number | undefined {
  const originX = divisionWowMarkOriginX[id]
  if (originX == null) return undefined
  const ratio = (originX - DIVISION_WOW_ALIGN_REF_X) / DIVISION_LOGO_VIEWBOX_HEIGHT
  return ratio === 0 ? undefined : ratio
}

function DivisionMark({
  id,
  className,
  active = true,
  size = 'mark',
}: {
  id: DivisionId
  className?: string
  /** Center/active logo = 100%, others = 30%. */
  active?: boolean
  /** `idle` matches non-hover header logo size. */
  size?: 'mark' | 'idle'
}) {
  const light = divisionBrandLogos.light[id]
  const dark = divisionBrandLogos.dark[id]
  if (!light || !dark) return null

  const wowAlignRatio = divisionWowAlignRatio(id)
  const alignStyle =
    wowAlignRatio == null
      ? undefined
      : ({ ['--wow-align-ratio' as string]: String(wowAlignRatio) } as CSSProperties)
  const logoClass = size === 'idle' ? idleDivisionLogoClass : markClass
  const alignVarsClass = size === 'idle' ? idleMarkAlignVarsClass : markAlignVarsClass

  return (
    <span
      className={cn(
        'block w-full min-w-0 text-left transition-opacity duration-200',
        alignVarsClass,
        active ? 'opacity-100' : 'opacity-30',
        className,
      )}
      style={alignStyle}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
      <img
        src={light}
        alt=""
        aria-hidden
        className={cn(logoClass, markImgAlignClass, 'dark:hidden')}
        decoding="async"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
      <img
        src={dark}
        alt=""
        aria-hidden
        className={cn(logoClass, markImgAlignClass, 'hidden dark:block')}
        decoding="async"
      />
    </span>
  )
}

function ParentCompanyRow({
  className,
  active = true,
  size = 'mark',
}: {
  className?: string
  active?: boolean
  size?: 'mark' | 'idle'
}) {
  const logoClass = size === 'idle' ? idleDivisionLogoClass : markClass

  return (
    <div
      className={cn(
        'flex w-max max-w-full items-center gap-1.5 transition-opacity duration-200 sm:gap-2',
        active ? 'opacity-100' : 'opacity-30',
        className,
      )}
    >
      <WowSuperagencyLogo
        className={cn(logoClass, 'max-w-[7.25rem] shrink-0 sm:max-w-[8.75rem] xl:max-w-[10.5rem]')}
      />
      <span className="shrink-0 self-center whitespace-nowrap font-outfit text-[9px] font-light leading-none tracking-[0.02em] text-black/55 dark:text-[#B0B0B0] md:text-[10px]">
        Parent Company
      </span>
    </div>
  )
}

function DivisionWheelList({
  listId,
  divisionId,
  onSelectSuperagency,
  onSelectDivision,
  className,
  optionItemHeight = 30,
}: {
  listId: string
  divisionId: DivisionId
  onSelectSuperagency: () => void
  onSelectDivision: (id: DivisionId) => void
  className?: string
  optionItemHeight?: number
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const skipCommitRef = useRef(true)
  const valueRef = useRef<string>(divisionId)
  const gestureRef = useRef({ y: 0, moved: false })
  const tapCommitRef = useRef(false)
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [value, setValue] = useState<string>(divisionId)

  const commitValue = useCallback(
    (next: string) => {
      if (next === SUPERAGENCY_VALUE) {
        onSelectSuperagency()
        return
      }
      onSelectDivision(next as DivisionId)
    },
    [onSelectDivision, onSelectSuperagency],
  )

  // Block commits on mount — opening tap / ghost events must not select+close.
  useEffect(() => {
    skipCommitRef.current = true
    valueRef.current = divisionId
    setValue(divisionId)
    tapCommitRef.current = false
    const timer = window.setTimeout(() => {
      skipCommitRef.current = false
    }, 650)
    return () => window.clearTimeout(timer)
  }, [divisionId])

  useEffect(() => {
    skipCommitRef.current = true
    tapCommitRef.current = false
    const timer = window.setTimeout(() => {
      skipCommitRef.current = false
    }, 650)
    return () => {
      window.clearTimeout(timer)
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current)
    }
  }, [])

  // Scroll/drag only browses. A real tap commits the centered logo.
  // WheelPicker preventDefault often blocks button onClick, so we detect tap ourselves.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const clearTapTimer = () => {
      if (tapTimerRef.current) {
        clearTimeout(tapTimerRef.current)
        tapTimerRef.current = null
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      if (skipCommitRef.current) return
      gestureRef.current = { y: event.clientY, moved: false }
      tapCommitRef.current = false
      clearTapTimer()
    }

    const onPointerMove = (event: PointerEvent) => {
      if (Math.abs(event.clientY - gestureRef.current.y) > 8) {
        gestureRef.current.moved = true
        tapCommitRef.current = false
        clearTapTimer()
      }
    }

    const onPointerUp = () => {
      if (gestureRef.current.moved || skipCommitRef.current) return

      // Mark as tap; prefer committing from onValueChange after click-to-center.
      // If value does not change (already centered), commit after the picker settles.
      tapCommitRef.current = true
      clearTapTimer()
      tapTimerRef.current = setTimeout(() => {
        if (!tapCommitRef.current || skipCommitRef.current) return
        tapCommitRef.current = false
        // Tapping the already-current division should not dismiss the open panel.
        if (valueRef.current === divisionId) return
        commitValue(valueRef.current)
      }, 380)
    }

    const onWheel = (event: Event) => {
      tapCommitRef.current = false
      clearTapTimer()
      event.stopPropagation()
    }

    const onTouchMove = (event: Event) => {
      event.stopPropagation()
    }

    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('pointercancel', onPointerUp)
    el.addEventListener('wheel', onWheel)
    el.addEventListener('touchmove', onTouchMove)
    return () => {
      clearTapTimer()
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('pointercancel', onPointerUp)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchmove', onTouchMove)
    }
  }, [commitValue, divisionId])

  const handleValueChange = useCallback(
    (next: string) => {
      valueRef.current = next
      setValue(next)
      if (skipCommitRef.current) return

      // Only commit when this value change came from a tap, not from drag/wheel browsing.
      if (tapCommitRef.current) {
        tapCommitRef.current = false
        if (tapTimerRef.current) {
          clearTimeout(tapTimerRef.current)
          tapTimerRef.current = null
        }
        if (next === divisionId) return
        commitValue(next)
      }
    },
    [commitValue, divisionId],
  )

  const options = useMemo<WheelPickerOption[]>(
    () => [
      {
        value: SUPERAGENCY_VALUE,
        label: (
          <div
            role="option"
            aria-label="WOW Superagency, Parent Company"
            aria-selected={value === SUPERAGENCY_VALUE}
            className="flex h-full w-full cursor-pointer items-center justify-start"
          >
            <ParentCompanyRow active={value === SUPERAGENCY_VALUE} size="idle" />
          </div>
        ),
        textValue: 'WOW Superagency Parent Company',
      },
      ...DIVISION_SWITCHER_ORDER.map((id) => ({
        value: id,
        label: (
          <div
            role="option"
            aria-label={DIVISION_SWITCHER_LABELS[id]}
            aria-selected={value === id}
            className="flex h-full w-full cursor-pointer items-center justify-start"
          >
            <DivisionMark id={id} active={value === id} size="idle" />
          </div>
        ),
        textValue: DIVISION_SWITCHER_LABELS[id],
      })),
    ],
    [value],
  )

  return (
    <div
      ref={rootRef}
      id={listId}
      data-lenis-prevent
      data-nav-scroll-lock-exempt
      className={cn(
        // Show option stack (prev/active/next); hide highlight strip to avoid duplicate center logo.
        'h-full w-full min-w-0 cursor-pointer overflow-hidden',
        '[&_[data-rwp]]:!cursor-pointer',
        '[&_[data-rwp-option]]:backface-hidden [&_[data-rwp-option]]:!cursor-pointer',
        '[&_[data-rwp-highlight-wrapper]]:pointer-events-none [&_[data-rwp-highlight-wrapper]]:!opacity-0',
        '[&_[data-rwp-highlight-item]]:pointer-events-none [&_[data-rwp-highlight-item]]:!opacity-0',
        className,
      )}
      role="listbox"
      aria-label="Switch WOW division"
    >
      <WheelPickerWrapper className="flex h-full w-full cursor-pointer items-center border-0 bg-transparent p-0 shadow-none">
        <WheelPicker
          options={options}
          value={value}
          onValueChange={handleValueChange}
          optionItemHeight={optionItemHeight}
          /* Must be > 4: visibleCount=4 → 90°/item and tan(90°) collapses the wheel. */
          visibleCount={8}
          classNames={{
            optionItem: '!cursor-pointer !justify-start text-left',
            highlightWrapper: 'bg-transparent',
            highlightItem: '!justify-start text-left',
          }}
        />
      </WheelPickerWrapper>
    </div>
  )
}

function ConfirmPreview({
  pending,
  onCancel,
  className,
}: {
  pending: PendingTarget
  onCancel: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      className={cn(
        'flex min-w-0 items-center overflow-hidden rounded-radius-sm bg-transparent px-3 py-1.5 text-left dark:bg-transparent md:px-4',
        className,
      )}
      aria-label="Change selected division"
      onClick={onCancel}
    >
      {pending.kind === 'division' ? (
        <DivisionMark id={pending.id} />
      ) : (
        <WowSuperagencyLogo
          className={cn(markClass, 'max-w-[7.25rem] shrink-0 sm:max-w-[8.75rem] xl:max-w-[10.5rem]')}
        />
      )}
    </button>
  )
}

function ConfirmActions({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void
  onConfirm: () => void
}) {
  return (
    <div className="flex shrink-0 items-center gap-2 md:gap-3">
      <button
        type="button"
        className={cn(
          confirmBtnClass,
          'border border-black/15 bg-white text-black hover:bg-black/5 dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:bg-white/5',
        )}
        aria-label="Cancel division switch"
        onClick={onCancel}
      >
        <X className="size-5 !stroke-current md:size-7 lg:size-8 xl:size-9" strokeWidth={2} aria-hidden />
      </button>
      <button
        type="button"
        className={cn(confirmBtnClass, 'bg-primary text-white hover:bg-primary/80')}
        aria-label="Confirm and visit selected division"
        onClick={onConfirm}
      >
        <Check className="size-5 !stroke-white md:size-7 lg:size-8 xl:size-9" strokeWidth={2.5} aria-hidden />
      </button>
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
  const locale = useLocale()
  const lenis = useLenis()
  const listId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const coarsePointerRef = useRef(false)
  /** Ignore outside-close briefly after open — mobile synthetic mousedown would close the panel. */
  const ignoreOutsideUntilRef = useRef(0)
  const openRef = useRef(false)

  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState<PendingTarget | null>(null)
  const [mobilePanelTop, setMobilePanelTop] = useState(0)
  const confirming = pending !== null
  const isInteractive = open || confirming
  openRef.current = open || confirming

  const isCoarsePointer = useCallback(() => {
    if (typeof window === 'undefined') return false
    return (
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    )
  }, [])

  const updateMobilePanelTop = useCallback(() => {
    const nav = rootRef.current?.closest('nav')
    if (!nav) return
    setMobilePanelTop(nav.getBoundingClientRect().bottom + 8)
  }, [])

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
    // Block outside-close from the same tap's delayed ghost mouse events.
    ignoreOutsideUntilRef.current = Date.now() + 700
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
    coarsePointerRef.current = isCoarsePointer()
    return () => clearCloseTimer()
  }, [clearCloseTimer, isCoarsePointer])

  useEffect(() => {
    onConfirmingChange?.(confirming)
  }, [confirming, onConfirmingChange])

  useEffect(() => {
    if (!open || confirming) return
    lenis?.stop()
    return () => {
      lenis?.start()
    }
  }, [confirming, lenis, open])

  useEffect(() => {
    if (!isInteractive) return
    updateMobilePanelTop()
    window.addEventListener('resize', updateMobilePanelTop)
    window.addEventListener('scroll', updateMobilePanelTop, true)
    return () => {
      window.removeEventListener('resize', updateMobilePanelTop)
      window.removeEventListener('scroll', updateMobilePanelTop, true)
    }
  }, [isInteractive, updateMobilePanelTop])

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

    const onOutsidePointer = (event: PointerEvent | MouseEvent | TouchEvent) => {
      if (Date.now() < ignoreOutsideUntilRef.current) return
      const target = event.target
      if (!(target instanceof Node)) return
      if (rootRef.current?.contains(target)) return
      closeSwitcher()
    }

    document.addEventListener('keydown', onKeyDown)
    // pointerdown covers touch + mouse; avoid duplicate touchstart+mousedown (ghost close).
    document.addEventListener('pointerdown', onOutsidePointer)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onOutsidePointer)
    }
  }, [closeSwitcher, onConfirmingChange, open, pending])

  const handleSelectSuperagency = () => {
    setPending({ kind: 'superagency', href: '/' })
    onConfirmingChange?.(true)
  }

  const handleSelectDivision = (id: DivisionId) => {
    // Stay open when the centered logo is the current page — avoids open-then-close on mobile.
    if (id === divisionId) return
    setPending({ kind: 'division', id, href: divisionHrefs[id] })
    onConfirmingChange?.(true)
  }

  const handleConfirm = () => {
    if (!pending) return
    const href = pending.href
    closeSwitcher()
    const pathname = getPathname({ locale, href })
    window.open(pathname, '_blank', 'noopener,noreferrer')
  }

  const handleCancelPending = () => {
    setPending(null)
    onConfirmingChange?.(false)
  }

  const idleLogo = (
    <Link
      href={homeHref}
      className="flex min-w-0 cursor-pointer items-center"
      aria-label={logoAlt}
      aria-haspopup="listbox"
      aria-expanded={isInteractive}
      onFocus={() => {
        // Desktop only — on mobile, focus+click would open then immediately close.
        if (mounted && !isCoarsePointer()) openSwitcher()
      }}
      onClick={(event) => {
        if (!isCoarsePointer()) return
        event.preventDefault()
        event.stopPropagation()
        // Ghost click after open lands on the logo again — don't treat it as "close".
        if (Date.now() < ignoreOutsideUntilRef.current) {
          if (!openRef.current) openSwitcher()
          return
        }
        if (openRef.current) {
          closeSwitcher()
        } else {
          openSwitcher()
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
      <img
        className={cn(idleDivisionLogoClass, 'dark:hidden')}
        src={logo.light}
        alt={logoAlt}
        width={200}
        height={24}
        decoding="async"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- local SVG brand marks */}
      <img
        className={cn(idleDivisionLogoClass, 'hidden dark:block')}
        src={logo.dark}
        alt=""
        width={200}
        height={24}
        decoding="async"
      />
    </Link>
  )

  return (
    <div
      ref={rootRef}
      className={cn(
        'relative z-[1001] flex min-w-0 items-center',
        /* Desktop confirming expands into the header; mobile keeps the idle logo slot. */
        confirming ? 'md:min-w-0 md:flex-1 md:gap-4 lg:gap-6' : 'md:shrink-0',
        'shrink ps-2 md:w-[150px] md:ps-3 lg:w-[200px] lg:ps-5',
        className,
      )}
      onMouseEnter={() => {
        // Hover open/close is desktop-only. Mobile synthesizes mouseleave when the
        // panel opens, which was auto-closing the division box.
        if (isCoarsePointer()) return
        clearCloseTimer()
        if (!confirming) openSwitcher()
      }}
      onMouseLeave={() => {
        if (isCoarsePointer()) return
        if (!confirming) scheduleClose()
      }}
    >
      {/* Mobile always keeps the division logo in the header. Desktop replaces it when open. */}
      <div className={cn(confirming && 'md:hidden', open && !confirming && 'md:invisible')}>
        {idleLogo}
      </div>

      {/* Desktop in-header UI */}
      {isInteractive ? (
        confirming && pending ? (
          <div className="hidden min-w-0 flex-1 items-center gap-3 md:flex md:gap-4 lg:gap-6">
            <ConfirmPreview
              pending={pending}
              onCancel={handleCancelPending}
              className={cn(switcherHeightClass, 'min-w-[240px] lg:min-w-[280px] xl:min-w-[300px]')}
            />
            <p className="hidden shrink-0 font-outfit text-[11px] font-light uppercase tracking-[0.16em] text-black/55 dark:text-white/80 sm:block md:text-xs lg:text-sm lg:tracking-[0.2em]">
              Visit there?
            </p>
            <div className="ms-auto">
              <ConfirmActions onCancel={handleCancelPending} onConfirm={handleConfirm} />
            </div>
          </div>
        ) : (
          <div
            className={cn(
              'absolute start-0 top-1/2 hidden min-w-0 -translate-y-1/2 cursor-pointer overflow-hidden ps-2 md:block md:w-[280px] md:ps-3 lg:w-[320px] lg:ps-5 xl:w-[340px]',
              wheelViewportClass,
            )}
            aria-owns={listId}
            data-nav-scroll-lock-exempt
          >
            <DivisionWheelList
              listId={listId}
              divisionId={divisionId}
              onSelectSuperagency={handleSelectSuperagency}
              onSelectDivision={handleSelectDivision}
              optionItemHeight={30}
            />
          </div>
        )
      ) : null}

      {/* Mobile panel — below the header, not inside it */}
      {isInteractive ? (
        <div
          className="fixed inset-x-[15px] z-[1005] md:hidden"
          style={{ top: mobilePanelTop || undefined }}
          data-nav-scroll-lock-exempt
        >
          {confirming && pending ? (
            <div className="flex items-center gap-2 rounded-radius-sm bg-white p-2 dark:bg-[#1F1F1F]">
              <ConfirmPreview
                pending={pending}
                onCancel={handleCancelPending}
                className="min-h-[52px] min-w-0 flex-1"
              />
              <ConfirmActions onCancel={handleCancelPending} onConfirm={handleConfirm} />
            </div>
          ) : (
            <div
              className="h-[90px] overflow-hidden rounded-radius-sm bg-white px-3 py-1 dark:bg-[#1F1F1F]"
              data-nav-scroll-lock-exempt
            >
              <DivisionWheelList
                listId={`${listId}-mobile`}
                divisionId={divisionId}
                onSelectSuperagency={handleSelectSuperagency}
                onSelectDivision={handleSelectDivision}
                optionItemHeight={30}
              />
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}

export type { WowDivisionBrandSwitcherProps }
