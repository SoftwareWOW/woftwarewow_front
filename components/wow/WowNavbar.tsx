'use client'

import {
  divisionLinkItems,
  divisionMenuItems,
  isDivisionNavLinkItem,
  type DivisionBrandProps,
} from '@/components/wow/divisions/division-chrome'
import DivisionMobileBottomNav from '@/components/wow/divisions/DivisionMobileBottomNav'
import { useContactDialogOptional } from '@/components/wow/shared/ContactDialogProvider'
import { WowNavLink } from '@/components/wow/nav/WowNavLink'
import { Link, usePathname } from '@/i18n/navigation'
import type { Dictionary } from '@/i18n/types'
import { ArrowUpRight, ChevronDown, Moon, Sun } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { useTheme } from 'next-themes'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import LanguageSwitcher from './LanguageSwitcher'
import type { NavigationData } from './nav/navigation-types'
import { navbarSuperagencyLogoClass } from './nav/nav-brand-assets'
import { WowSuperagencyLogo } from './nav/WowSuperagencyLogo'
import WowDivisionBrandSwitcher from './nav/WowDivisionBrandSwitcher'
import { navPillActiveClass, navPillInactiveClass } from './nav/nav-interaction-styles'
import WowMegaMenuPanel from './nav/WowMegaMenuPanel'
import WowMenuCrawlLinks from './nav/WowMenuCrawlLinks'
import WowMobileBottomNav from './nav/WowMobileBottomNav'
import WowMobileMenuSheet from './nav/WowMobileMenuSheet'
import { mobileNavInsetClass } from './nav/mobile-nav-shell'
import { NavbarActionMenuItem } from './nav/NavbarActionMenuItem'
import {
  NavbarAiMenuIcon,
  NavbarLanguageMenuIcon,
  NavbarParentHomeIcon,
} from './nav/NavbarActionMenuIcons'

const actionBtnClass =
  'group flex shrink-0 items-center justify-center rounded-radius-sm bg-primary p-4 text-white transition-all duration-300 ease-out hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 [&_svg]:!text-white size-[52px] md:size-[56px] lg:size-[65px] xl:size-[79px] md:p-4 lg:p-5'

const actionMenuIconClass =
  'size-7 !text-white !stroke-white md:size-8 lg:size-9 xl:size-10'

const actionMenuThemeIconClass = cn(
  actionMenuIconClass,
  'transition-transform duration-300 ease-out group-hover:rotate-[180deg]',
)

export type WowNavbarBrand = 'superagency' | DivisionBrandProps

type WowNavbarProps = {
  navbar: Dictionary['navbar']
  navigation: Dictionary['navigation'] | NavigationData
  languageSwitcher: Dictionary['languageSwitcher']
  brand?: WowNavbarBrand
  /** Link-only pills for mobile when division has no mega menu. */
  mobileLinkNavItems?: ReadonlyArray<{ id: string; label: string; href: string }>
  hasMegaMenu?: boolean
}

export default function WowNavbar({
  navbar,
  navigation,
  languageSwitcher,
  brand = 'superagency',
  mobileLinkNavItems,
  hasMegaMenu: hasMegaMenuProp,
}: WowNavbarProps) {
  const navData = navigation as NavigationData
  const menuItems = useMemo(() => divisionMenuItems(navData), [navData])
  const topLinkItems = useMemo(() => divisionLinkItems(navData), [navData])
  const useMegaMenu = hasMegaMenuProp ?? menuItems.length > 0
  const contactDialog = useContactDialogOptional()
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null)
  const [mobileMenuId, setMobileMenuId] = useState<string | null>(null)
  const [actionMenuOpen, setActionMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [navbarHidden, setNavbarHidden] = useState(false)
  const [divisionConfirming, setDivisionConfirming] = useState(false)

  const actionMenuRef = useRef<HTMLDivElement>(null)
  const navContainerRef = useRef<HTMLDivElement>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastScrollYRef = useRef(0)

  const { systemTheme, theme, setTheme } = useTheme()
  const currentTheme = theme === 'system' ? systemTheme : theme
  const lenis = useLenis()
  const lenisRef = useRef(lenis)
  lenisRef.current = lenis
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const menuOpen = Boolean(activeMenuId || mobileMenuId)

    if (!menuOpen) return

    const preventBackgroundScroll = (event: WheelEvent | TouchEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (navContainerRef.current?.contains(target)) return
      const element = target instanceof Element ? target : target.parentElement
      if (element?.closest('[data-nav-scroll-lock-exempt]')) return
      event.preventDefault()
    }

    lenisRef.current?.stop()
    document.addEventListener('wheel', preventBackgroundScroll, { passive: false })
    document.addEventListener('touchmove', preventBackgroundScroll, { passive: false })

    return () => {
      document.removeEventListener('wheel', preventBackgroundScroll)
      document.removeEventListener('touchmove', preventBackgroundScroll)
      lenisRef.current?.start()
    }
  }, [activeMenuId, mobileMenuId])

  useEffect(() => {
    const getScrollY = () => lenis?.scroll ?? window.scrollY
    lastScrollYRef.current = getScrollY()

    const handleScroll = (currentScrollY: number) => {
      if (activeMenuId || mobileMenuId || actionMenuOpen) return

      const scrollingDown = currentScrollY > lastScrollYRef.current
      const scrollingUp = currentScrollY < lastScrollYRef.current
      const docHeight = document.documentElement.scrollHeight
      const nearBottom = currentScrollY + window.innerHeight >= docHeight - 120

      if (nearBottom) {
        setNavbarHidden(true)
        setActiveMenuId(null)
      } else if (currentScrollY < 80) {
        setNavbarHidden(false)
      } else if (scrollingDown) {
        setNavbarHidden(true)
        setActiveMenuId(null)
      } else if (scrollingUp) {
        setNavbarHidden(false)
      }

      lastScrollYRef.current = currentScrollY
    }

    if (lenis) {
      const onLenisScroll = ({ scroll }: { scroll: number }) => handleScroll(scroll)

      lenis.on('scroll', onLenisScroll)

      return () => {
        lenis.off('scroll', onLenisScroll)
      }
    }

    const onWindowScroll = () => handleScroll(window.scrollY)

    window.addEventListener('scroll', onWindowScroll, { passive: true })

    return () => window.removeEventListener('scroll', onWindowScroll)
  }, [actionMenuOpen, activeMenuId, mobileMenuId, lenis])

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const closeMegaMenu = useCallback(() => {
    clearCloseTimer()
    setActiveMenuId(null)
    setActionMenuOpen(false)
  }, [clearCloseTimer])

  const closeAllMenus = useCallback(() => {
    clearCloseTimer()
    setActiveMenuId(null)
    setMobileMenuId(null)
    setActionMenuOpen(false)
  }, [clearCloseTimer])

  const openMegaMenu = useCallback(
    (id: string) => {
      clearCloseTimer()
      setActiveMenuId(id)
      setActionMenuOpen(false)
      setNavbarHidden(false)
    },
    [clearCloseTimer],
  )

  const scheduleCloseMegaMenu = useCallback(() => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => setActiveMenuId(null), 350)
  }, [clearCloseTimer])

  const openActionMenuOnDesktop = () => {
    if (window.innerWidth >= 768) {
      clearCloseTimer()
      setActiveMenuId(null)
      setActionMenuOpen(true)
      setNavbarHidden(false)
    }
  }

  const closeActionMenuOnDesktop = () => {
    if (window.innerWidth >= 768) {
      setActionMenuOpen(false)
    }
  }

  useEffect(() => {
    if (!actionMenuOpen) return
    setNavbarHidden(false)

    const handleClickOutside = (e: MouseEvent) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target as Node)) {
        setActionMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [actionMenuOpen])

  useEffect(() => {
    if (!activeMenuId) return

    const handleClickOutside = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        closeMegaMenu()
      }
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMegaMenu()
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [activeMenuId, closeMegaMenu])

  useEffect(() => {
    return () => clearCloseTimer()
  }, [clearCloseTimer])

  useEffect(() => {
    closeAllMenus()
  }, [pathname, closeAllMenus])

  const handleToggleTheme = () => setTheme(currentTheme === 'dark' ? 'light' : 'dark')

  /** Match WowProjects: up-right arrow with the same dual-arrow slide on hover. */
  const mainIcon = (
    <span className="relative size-7 overflow-hidden md:size-8 lg:size-9 xl:size-10">
      <ArrowUpRight
        aria-hidden
        className="absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 !stroke-white !text-white opacity-100 transition-all duration-500 group-hover:-translate-y-12 group-hover:translate-x-8 group-hover:opacity-0 md:size-8 lg:size-9 xl:size-10"
        strokeWidth={2}
      />
      <ArrowUpRight
        aria-hidden
        className="absolute left-1/2 top-1/2 size-7 -translate-x-[140%] translate-y-[140%] !stroke-white !text-white opacity-0 transition-all duration-500 group-hover:-translate-x-1/2 group-hover:-translate-y-1/2 group-hover:opacity-100 md:size-8 lg:size-9 xl:size-10"
        strokeWidth={2}
      />
    </span>
  )

  const isDivisionBrand = brand !== 'superagency'
  const themeToggleHint = currentTheme === 'dark' ? 'Light' : 'Dark'
  const themeMenuIcon =
    currentTheme === 'dark' ? (
      <Sun aria-hidden className={actionMenuThemeIconClass} strokeWidth={1.5} />
    ) : (
      <Moon aria-hidden className={actionMenuThemeIconClass} strokeWidth={1.5} />
    )

  const mobileItem = menuItems.find((item) => item.id === mobileMenuId) ?? null

  const pillClass = (active: boolean) =>
    `group/nav-pill flex items-center justify-center gap-1 whitespace-nowrap rounded-radius-sm px-2.5 py-4 font-outfit text-[10px] font-light uppercase tracking-[1px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:px-3 md:py-[18px] lg:gap-[6px] lg:px-5 lg:py-5 lg:text-xs lg:tracking-[1.4px] xl:px-8 xl:py-[24px] xl:text-sm xl:tracking-[2.1px] ${
      active ? navPillActiveClass : navPillInactiveClass
    }`

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[1000] w-full max-w-full overflow-x-clip px-[15px] pt-2 md:px-4 lg:px-8"
        initial={false}
        animate={{
          y: navbarHidden && !actionMenuOpen ? '-120%' : '0%',
        }}
        transition={{
          duration: 0.32,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <div
          ref={navContainerRef}
          className="mx-auto w-full max-w-[1370px] min-w-0"
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleCloseMegaMenu}
        >
          <nav
            className="relative flex w-full min-w-0 items-center justify-between gap-2 rounded-radius-sm bg-white p-[10px] dark:bg-[#1F1F1F] "
            aria-label={brand === 'superagency' ? navbar.mainNavigation : `${brand.logoAlt} navigation`}
          >
            {brand === 'superagency' ? (
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-[1001] flex min-w-0 max-w-[min(100%,16.8125rem)] flex-1 items-center overflow-hidden ps-2 sm:max-w-none md:max-w-[16.8125rem] md:shrink-0 md:flex-none md:overflow-visible md:ps-3 lg:ps-5"
              >
                <WowSuperagencyLogo
                  className={cn(navbarSuperagencyLogoClass, 'max-md:max-w-[calc(100vw-100px)]')}
                />
              </Link>
            ) : (
              <WowDivisionBrandSwitcher
                divisionId={brand.id}
                homeHref={brand.homeHref}
                logo={brand.logo}
                logoAlt={brand.logoAlt}
                onOpenChange={(open) => {
                  if (open) {
                    closeMegaMenu()
                    setActionMenuOpen(false)
                    setNavbarHidden(false)
                  }
                }}
                onConfirmingChange={setDivisionConfirming}
              />
            )}

            {!divisionConfirming ? (
              <ul className="hidden min-w-0 flex-1 items-center justify-center md:flex md:gap-0 lg:gap-1 xl:gap-0">
                {navData.items.map((item) => {
                  if (isDivisionNavLinkItem(item)) {
                    return (
                      <li key={item.id} className="shrink">
                        <WowNavLink
                          href={item.href}
                          className={pillClass(false)}
                          onMouseEnter={closeMegaMenu}
                          onFocus={closeMegaMenu}
                        >
                          {item.label}
                        </WowNavLink>
                      </li>
                    )
                  }

                  const isActive = activeMenuId === item.id

                  return (
                    <li key={item.id} className="shrink">
                      <button
                        type="button"
                        onMouseEnter={() => openMegaMenu(item.id)}
                        onFocus={() => openMegaMenu(item.id)}
                        onClick={() => (isActive ? closeMegaMenu() : openMegaMenu(item.id))}
                        className={pillClass(isActive)}
                        aria-expanded={isActive}
                        aria-haspopup="true"
                      >
                        {item.label}

                        <span
                          className={`flex shrink-0 transition-transform duration-300 ${
                            isActive ? 'rotate-180' : ''
                          }`}
                        >
                          <ChevronDown
                            aria-hidden
                            className={`h-3 w-5 shrink-0 transition-colors duration-300 ${
                              isActive
                                ? 'stroke-black text-black dark:stroke-white dark:text-white'
                                : 'stroke-current text-current dark:stroke-dark-100 dark:text-dark-100 dark:group-hover/nav-pill:stroke-white dark:group-hover/nav-pill:text-white'
                            }`}
                            strokeWidth={1.2}
                          />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="hidden min-w-0 flex-1 md:block" aria-hidden />
            )}

            {/* Keep the actions button on mobile while confirming; hide only on desktop confirm. */}
            <div
              className={cn(
                'relative z-[1002]',
                divisionConfirming && 'max-md:flex md:hidden',
                !divisionConfirming && 'flex',
              )}
              ref={actionMenuRef}
              onMouseEnter={openActionMenuOnDesktop}
              onMouseLeave={closeActionMenuOnDesktop}
            >
                <button
                  type="button"
                  onClick={() => {
                    if (window.innerWidth < 768) {
                      setActionMenuOpen((open) => !open)
                      setActiveMenuId(null)
                    }
                  }}
                  className={`${actionBtnClass} ${actionMenuOpen ? 'bg-primary/80' : ''}`}
                  aria-label={actionMenuOpen ? navbar.closeActions : navbar.openActions}
                  aria-expanded={actionMenuOpen}
                >
                  {mainIcon}
                </button>

                {actionMenuOpen && (
                  <div className="absolute -left-[6px] top-full z-50 flex flex-col gap-2 rounded-bl-lg rounded-br-lg bg-white p-2 dark:bg-dark">
                    {isDivisionBrand ? (
                      <NavbarActionMenuItem hint="WOW Superagency">
                        <Link
                          href="/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={actionBtnClass}
                          aria-label="WOW Superagency"
                          onClick={() => setActionMenuOpen(false)}
                        >
                          <NavbarParentHomeIcon className={actionMenuIconClass} />
                        </Link>
                      </NavbarActionMenuItem>
                    ) : null}

                    {mounted && (
                      <NavbarActionMenuItem hint={themeToggleHint}>
                        <button
                          type="button"
                          className={actionBtnClass}
                          aria-label={navbar.toggleDarkMode}
                          onClick={handleToggleTheme}
                        >
                          {themeMenuIcon}
                        </button>
                      </NavbarActionMenuItem>
                    )}

                    <NavbarActionMenuItem hint="Language">
                      <button
                        type="button"
                        className={actionBtnClass}
                        aria-label={navbar.changeLanguage}
                        onClick={() => {
                          setActionMenuOpen(false)
                          setLanguageOpen(true)
                        }}
                      >
                        <NavbarLanguageMenuIcon className={actionMenuIconClass} />
                      </button>
                    </NavbarActionMenuItem>

                    <NavbarActionMenuItem hint="Chat">
                      <button
                        type="button"
                        className={actionBtnClass}
                        aria-label={navbar.openMessages}
                        onClick={() => {
                          setActionMenuOpen(false)
                          contactDialog?.open()
                        }}
                      >
                        <NavbarAiMenuIcon className={actionMenuIconClass} />
                      </button>
                    </NavbarActionMenuItem>
                  </div>
                )}
            </div>
          </nav>

          {useMegaMenu ? <WowMenuCrawlLinks items={menuItems} /> : null}

          {useMegaMenu && activeMenuId && menuItems.some((item) => item.id === activeMenuId) && (
            <div className="hidden md:block" onMouseEnter={clearCloseTimer}>
              <div className="animate-mega-menu-in mx-auto mt-2 max-w-full overflow-hidden rounded-radius-sm bg-white 2xl:max-w-[1370px] dark:bg-dark">
                <div className="relative overflow-hidden">
                  {menuItems.map((item) => {
                    const isActive = activeMenuId === item.id
                    const itemIndex = menuItems.findIndex((i) => i.id === item.id)
                    const activeIndex = menuItems.findIndex((i) => i.id === activeMenuId)
                    const direction = activeIndex > itemIndex ? 1 : -1

                    return (
                      <motion.div
                        key={item.id}
                        className={
                          isActive
                            ? 'relative z-10 w-full'
                            : 'pointer-events-none absolute left-0 right-0 top-0 -z-10 h-0 overflow-hidden'
                        }
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          x: isActive ? 0 : direction > 0 ? 20 : -20,
                          pointerEvents: isActive ? 'auto' : 'none',
                        }}
                        transition={{
                          duration: 0.42,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <WowMegaMenuPanel
                          item={item}
                          detailPanels={navigation.detailPanels}
                          noOuterShell
                          onNavigate={closeMegaMenu}
                        />
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.header>

      <motion.div
        className={`fixed bottom-0 z-[1003] w-full max-w-full overflow-x-clip pb-[calc(15px+env(safe-area-inset-bottom))] md:hidden ${mobileNavInsetClass}`}
        initial={false}
        animate={{
          y: navbarHidden ? 'calc(100% + 100px)' : '0%',
        }}
        transition={{
          duration: 0.32,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {useMegaMenu ? (
          <WowMobileBottomNav
            items={menuItems}
            activeId={mobileMenuId}
            onSelect={(id) => {
              setMobileMenuId(id || null)
              setNavbarHidden(false)
            }}
          />
        ) : (
          <DivisionMobileBottomNav
            items={
              mobileLinkNavItems ??
              topLinkItems.map((item) => ({
                id: item.id,
                label: item.label,
                href: item.href,
              }))
            }
          />
        )}
      </motion.div>

      {useMegaMenu ? (
        <WowMobileMenuSheet
          item={mobileItem}
          navbar={navbar}
          onClose={() => {
            setMobileMenuId(null)
          }}
        />
      ) : null}

      <LanguageSwitcher open={languageOpen} onOpenChange={setLanguageOpen} dictionary={languageSwitcher} />
    </>
  )
}
