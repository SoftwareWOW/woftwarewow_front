'use client'

import {
  footerAccessRowClass,
  footerAccessTabClass,
  footerAccessTabs,
  footerLegalLinks,
  footerMiddleSectionClass,
  footerShellContainerClass,
  footerTabActiveClass,
  footerTabButtonClass,
  footerTabIconButtonClass,
  footerTabIdleClass,
  footerItemSurfaceClass,
  footerTabPanelClass,
} from '@/components/wow/footer/footer-shell-styles'
import { staticFooterClass, stickyFooterClass } from '@/components/wow/footer-layout'
import { useFooterScrollChain } from '@/components/wow/footer/useFooterScrollChain'
import { useStickyFooterHeight } from '@/components/wow/useStickyFooterHeight'
import { useMeetDialogOptional } from '@/components/wow/shared/MeetDialogProvider'
import Link from '@/components/shared/SiteLink'
import { cn } from '@/utils/cn'
import { useFooterPanelMinHeight } from '@/components/wow/footer/useFooterPanelMinHeight'
import { FooterAskWowTabIcon } from '@/components/wow/footer/FooterAskWowTabIcon'
import type { Locale } from '@/i18n/config'
import { House } from 'lucide-react'
import { useLocale } from 'next-intl'
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react'

export type FooterTabDefinition = {
  id: string
  label: string
}

type WowFooterShellProps = {
  tabs: ReadonlyArray<FooterTabDefinition>
  defaultTabId?: string
  showAskTab?: boolean
  copyright: string
  watermark?: ReactNode
  renderPanel: (tabId: string) => ReactNode
  tablistLabel?: string
  staticFooter?: boolean
}

export default function WowFooterShell({
  tabs,
  defaultTabId = 'ask',
  showAskTab = true,
  copyright,
  watermark,
  renderPanel,
  tablistLabel = 'Footer sections',
  staticFooter = false,
}: WowFooterShellProps) {
  const footerRef = useStickyFooterHeight<HTMLElement>(!staticFooter)
  useFooterScrollChain(footerRef, !staticFooter)
  const locale = useLocale() as Locale
  const meetDialog = useMeetDialogOptional()
  const [activeTab, setActiveTab] = useState(defaultTabId)
  const tablistRowRef = useRef<HTMLDivElement>(null)
  const [tablistRowWidth, setTablistRowWidth] = useState<number | null>(null)

  useEffect(() => {
    const row = tablistRowRef.current
    if (!row) return

    const updateWidth = () => {
      setTablistRowWidth(row.getBoundingClientRect().width)
    }

    updateWidth()
    const observer = new ResizeObserver(updateWidth)
    observer.observe(row)
    window.addEventListener('resize', updateWidth)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateWidth)
    }
  }, [showAskTab, tabs])

  const shellStyle: CSSProperties | undefined =
    tablistRowWidth != null && tablistRowWidth > 0
      ? ({ ['--footer-tablist-width' as string]: `${tablistRowWidth}px` } as CSSProperties)
      : undefined

  const measureTabIds = useMemo(() => {
    const ids: string[] = []
    if (showAskTab) ids.push('ask')
    for (const tab of tabs) ids.push(tab.id)
    return ids
  }, [showAskTab, tabs])

  const { measureRef, panelMinHeight } = useFooterPanelMinHeight(measureTabIds)
  const [lockPanelHeight, setLockPanelHeight] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setLockPanelHeight(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const tabPanelStyle: CSSProperties | undefined =
    lockPanelHeight && panelMinHeight > 0
      ? { minHeight: panelMinHeight, height: panelMinHeight }
      : undefined

  const handleAccessClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '/meet' && meetDialog) {
      event.preventDefault()
      meetDialog.open()
    }
  }

  return (
    <footer ref={footerRef} className={staticFooter ? staticFooterClass : stickyFooterClass}>
      <style>{`
        [data-footer-access] button[aria-label="Home"] {
          border: 0;
          box-shadow: none;
        }
        @media (max-width: 1800px), (max-height: 900px) {
          html,
          body {
            scrollbar-width: none !important;
            scrollbar-gutter: auto !important;
            -ms-overflow-style: none !important;
          }
          html::-webkit-scrollbar,
          body::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }
        }
        @media (max-height: 900px) {
          footer.footer-scroll-region {
            top: 20px;
            bottom: 0;
            height: auto;
            max-height: none;
            overflow-x: hidden;
            overflow-y: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          footer.footer-scroll-region::-webkit-scrollbar,
          [data-footer-shell] [role="tabpanel"]::-webkit-scrollbar {
            display: none;
            width: 0;
            height: 0;
          }
          footer.footer-scroll-region > .footer-frame {
            display: flex;
            height: auto;
            min-height: 100%;
            flex-direction: column;
            padding-top: 0;
            padding-bottom: 0;
          }
          footer.footer-scroll-region > .footer-frame > .footer-frame-inner {
            display: flex;
            min-height: 100%;
            flex: 1 0 auto;
            flex-direction: column;
          }
          [data-footer-shell] {
            gap: 0.625rem;
            height: auto;
            min-height: 100%;
            flex: 1 0 auto;
          }
          [data-footer-middle] {
            display: flex;
            flex-direction: column;
            gap: 0.625rem;
            min-height: 0;
            flex: 1 0 auto;
          }
          [data-footer-shell] [role="tablist"] {
            min-height: 2.5rem;
          }
          [data-footer-shell] [role="tab"]:not([aria-label="Ask WOW"]) {
            height: 2.5rem;
            min-height: 2.5rem;
            max-height: 2.5rem;
            padding-left: 1rem;
            padding-right: 1rem;
          }
          [data-footer-shell] [role="tab"][aria-label="Ask WOW"] {
            width: 2.5rem;
            height: 2.5rem;
            min-width: 2.5rem;
            min-height: 2.5rem;
            max-width: 2.5rem;
            max-height: 2.5rem;
            padding: 0;
          }
          [data-footer-access] {
            min-height: 2rem;
          }
          [data-footer-access] a {
            height: 2rem;
            min-height: 2rem;
            max-height: 2rem;
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }
          [data-footer-access] button {
            width: 2rem;
            height: 2rem;
            min-width: 2rem;
            min-height: 2rem;
            max-width: 2rem;
            max-height: 2rem;
            padding: 0;
          }
          [data-footer-shell] [role="tabpanel"] {
            height: auto !important;
            min-height: 0 !important;
            flex: 1 0 auto;
            overflow: visible;
            align-items: center;
            justify-content: center;
          }
          [data-footer-shell] [role="tabpanel"] > * {
            height: auto !important;
            min-height: 0 !important;
            flex: 0 0 auto !important;
          }
          .footer-contact-card {
            padding: 0.75rem;
            gap: 0.75rem;
          }
          .footer-contact-card-body {
            gap: 0.75rem;
          }
          .footer-resources {
            padding-top: 0.5rem;
            row-gap: 1.5rem;
            column-gap: 3rem;
          }
          .footer-resources-col {
            gap: 0.375rem;
          }
          .footer-resource-link {
            gap: 0.5rem;
            padding-top: 0.125rem;
            padding-bottom: 0.125rem;
          }
        }
      `}</style>
      <div className="footer-frame relative bg-background px-3 pt-2 pb-0 transition-colors duration-300 dark:bg-[#151515] sm:px-4 sm:pt-3 2xl:px-10 2xl:pt-5">
        <div className="footer-frame-inner relative z-10 mx-auto w-full max-w-[1440px]">
          <div className={footerShellContainerClass} data-footer-shell style={shellStyle}>
            <div
              ref={measureRef}
              aria-hidden
              className="pointer-events-none invisible absolute left-0 top-0 -z-10 hidden h-0 w-full overflow-hidden opacity-0 lg:block"
            >
              {measureTabIds.map((tabId) => (
                <div key={tabId} data-footer-panel-measure className="absolute left-0 top-0 w-full max-w-full">
                  {renderPanel(tabId)}
                </div>
              ))}
            </div>

            <div
              role="tablist"
              aria-label={tablistLabel}
              className={cn(
                'flex w-full max-w-full shrink-0 justify-center px-3 sm:px-4 2xl:px-6',
                'min-h-9 sm:min-h-10 2xl:min-h-[79px] max-h-[920px]:2xl:min-h-10',
              )}
            >
              <div
                ref={tablistRowRef}
                className={cn(
                  'inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 2xl:gap-5',
                )}
              >
              {showAskTab ? (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'ask'}
                  onClick={() => setActiveTab('ask')}
                  aria-label="Ask WOW"
                  className={cn(
                    'group',
                    footerTabIconButtonClass,
                    activeTab === 'ask' ? footerTabActiveClass : footerTabIdleClass,
                  )}
                >
                  <FooterAskWowTabIcon active={activeTab === 'ask'} />
                </button>
              ) : null}

              {tabs.map((tab) => {
                const selected = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(footerTabButtonClass, selected ? footerTabActiveClass : footerTabIdleClass)}
                  >
                    {tab.label}
                  </button>
                )
              })}
              </div>
            </div>

            <div className={footerMiddleSectionClass} data-footer-middle>
              <div role="tabpanel" className={footerTabPanelClass} style={tabPanelStyle}>
                {renderPanel(activeTab)}
              </div>

              <div className={footerAccessRowClass} data-footer-access>
                <button
                  type="button"
                  onClick={() => setActiveTab(showAskTab ? 'ask' : tabs[0]?.id ?? 'ask')}
                  aria-label="Home"
                  className={cn(
                    footerTabIconButtonClass,
                    '!border-0 shadow-none',
                    '!text-[#808080]',
                    footerItemSurfaceClass,
                  )}
                >
                  <House className="size-5 sm:size-6 2xl:size-[30px]" strokeWidth={1.5} />
                </button>

                {footerAccessTabs(locale).map((tab) => {
                  // Help/Support live outside next-intl (subdomain or /help|/support).
                  if (tab.label === 'Help' || tab.label === 'Support') {
                    return (
                      <a key={tab.label} href={tab.href} className={footerAccessTabClass}>
                        {tab.label}
                      </a>
                    )
                  }

                  return (
                    <Link
                      key={tab.label}
                      href={tab.href}
                      onClick={(event) => handleAccessClick(event, tab.href)}
                      className={footerAccessTabClass}
                    >
                      {tab.label}
                    </Link>
                  )
                })}
              </div>
            </div>

            <div className="h-px w-[min(1248px,calc(100%-1.5rem))] bg-[#1515151A] dark:bg-[#EDF0F51A]" />

            <div
              className="flex w-full max-w-[1248px] shrink-0 flex-col items-center justify-between gap-2 px-3 sm:px-5 md:flex-row md:gap-3 2xl:px-6"
              data-footer-legal
            >
              <span className="text-center font-outfit text-[11px] font-light leading-[1.5] !text-[#808080] sm:text-xs md:text-left 2xl:text-[20px] 2xl:leading-[1.6]">
                {copyright}
              </span>

              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 2xl:gap-x-[13px]">
                {footerLegalLinks.map((link, index) => (
                  <span key={link.label} className="inline-flex items-center gap-x-2 2xl:gap-x-[13px]">
                    {index > 0 ? (
                      <span
                        className="font-outfit text-[11px] font-light !text-[#808080] sm:text-xs 2xl:text-[20px]"
                        aria-hidden
                      >
                        ·
                      </span>
                    ) : null}
                    <Link
                      href={link.href}
                      className="rounded-radius-sm px-1 py-0.5 font-outfit text-[11px] font-light leading-[1.5] !text-[#808080] transition-colors hover:!text-primary sm:text-xs 2xl:text-[20px] 2xl:leading-[1.6]"
                    >
                      {link.label}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {watermark ? (
        <div
          aria-hidden
          className="footer-wow-watermark pointer-events-none w-full max-w-full shrink-0 select-none border-0 bg-transparent pb-2 pt-0 shadow-none sm:pb-2.5"
          data-footer-watermark
        >
          <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-4 2xl:px-10">
            <div className="mx-auto flex w-full max-w-[1248px] justify-center border-0 px-3 shadow-none sm:px-5 2xl:px-6">
              {watermark}
            </div>
          </div>
        </div>
      ) : null}
    </footer>
  )
}
