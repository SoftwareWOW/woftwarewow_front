'use client'

import { HelpSupportLanguageSwitcher } from '@/components/wow/help-support/HelpSupportLanguageSwitcher'
import { NavbarActionMenuItem } from '@/components/wow/nav/NavbarActionMenuItem'
import {
  NavbarAiMenuIcon,
  NavbarLanguageMenuIcon,
  NavbarParentHomeIcon,
} from '@/components/wow/nav/NavbarActionMenuIcons'
import { navbarSuperagencyLogoClass } from '@/components/wow/nav/nav-brand-assets'
import { navPillActiveClass, navPillInactiveClass } from '@/components/wow/nav/nav-interaction-styles'
import { WowSuperagencyLogo } from '@/components/wow/nav/WowSuperagencyLogo'
import { useContactDialogOptional } from '@/components/wow/shared/ContactDialogProvider'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/types'
import { siteHomeUrl } from '@/lib/help-support-urls'
import { cn } from '@/utils/cn'
import { motion } from 'framer-motion'
import { ArrowUpRight, House, Menu, Moon, Sun, X } from 'lucide-react'
import { useLocale } from 'next-intl'
import { useTheme } from 'next-themes'
import { useEffect, useId, useRef, useState } from 'react'

const actionBtnClass =
  'group flex shrink-0 items-center justify-center rounded-radius-sm bg-primary p-4 text-white transition-all duration-300 ease-out hover:bg-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 [&_svg]:!text-white size-[52px] md:size-[56px] lg:size-[65px] xl:size-[79px] md:p-4 lg:p-5'

const actionMenuIconClass =
  'size-7 !text-white !stroke-white md:size-8 lg:size-9 xl:size-10'

const actionMenuThemeIconClass = cn(
  actionMenuIconClass,
  'transition-transform duration-300 ease-out group-hover:rotate-[180deg]',
)

export type HelpSupportNavLink = {
  id: string
  label: string
  href: string
}

type HelpSupportNavbarProps = {
  homeHref: string
  homeLabel?: string
  links: readonly HelpSupportNavLink[]
  activePath?: string
  navbar: Dictionary['navbar']
  languageSwitcher: Dictionary['languageSwitcher']
  /** This same page in each language. */
  alternates?: Partial<Record<Locale, string>>
}

export function HelpSupportNavbar({
  homeHref,
  homeLabel = 'Home',
  links,
  activePath = '',
  navbar,
  languageSwitcher,
  alternates,
}: HelpSupportNavbarProps) {
  const [actionMenuOpen, setActionMenuOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [mobileLinksOpen, setMobileLinksOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [navbarHidden, setNavbarHidden] = useState(false)
  const actionMenuRef = useRef<HTMLDivElement>(null)
  const lastScrollYRef = useRef(0)
  const mobileMenuId = useId()
  const contactDialog = useContactDialogOptional()
  const locale = useLocale()
  const { systemTheme, theme, setTheme } = useTheme()
  const currentTheme = theme === 'system' ? systemTheme : theme

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!actionMenuOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target as Node)) {
        setActionMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [actionMenuOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 768px)').matches) setMobileLinksOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    lastScrollYRef.current = window.scrollY

    const handleScroll = () => {
      if (actionMenuOpen || mobileLinksOpen || languageOpen) return

      const currentScrollY = window.scrollY
      const scrollingDown = currentScrollY > lastScrollYRef.current
      const scrollingUp = currentScrollY < lastScrollYRef.current
      const docHeight = document.documentElement.scrollHeight
      const nearBottom = currentScrollY + window.innerHeight >= docHeight - 120

      if (nearBottom) {
        setNavbarHidden(true)
      } else if (currentScrollY < 80) {
        setNavbarHidden(false)
      } else if (scrollingDown) {
        setNavbarHidden(true)
      } else if (scrollingUp) {
        setNavbarHidden(false)
      }

      lastScrollYRef.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [actionMenuOpen, languageOpen, mobileLinksOpen])

  useEffect(() => {
    if (actionMenuOpen || mobileLinksOpen || languageOpen) setNavbarHidden(false)
  }, [actionMenuOpen, languageOpen, mobileLinksOpen])

  const openActionMenuOnDesktop = () => {
    if (window.innerWidth >= 768) {
      setActionMenuOpen(true)
      setMobileLinksOpen(false)
    }
  }

  const closeActionMenuOnDesktop = () => {
    if (window.innerWidth >= 768) setActionMenuOpen(false)
  }

  const handleToggleTheme = () => setTheme(currentTheme === 'dark' ? 'light' : 'dark')
  const themeToggleHint = currentTheme === 'dark' ? navbar.lightHint : navbar.darkHint
  // On help/support subdomains, brand must leave the host for the main marketing site.
  const siteHome = `${siteHomeUrl()}/${locale}`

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

  const themeMenuIcon =
    currentTheme === 'dark' ? (
      <Sun aria-hidden className={actionMenuThemeIconClass} strokeWidth={1.5} />
    ) : (
      <Moon aria-hidden className={actionMenuThemeIconClass} strokeWidth={1.5} />
    )

  const pillClass = (active: boolean) =>
    cn(
      'group/nav-pill flex w-full items-center justify-start gap-1 whitespace-nowrap rounded-radius-sm px-2.5 py-4 font-outfit text-[10px] font-light uppercase tracking-[1px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:w-auto md:justify-center md:px-3 md:py-[18px] lg:gap-[6px] lg:px-5 lg:py-5 lg:text-xs lg:tracking-[1.4px] xl:px-8 xl:py-[24px] xl:text-sm xl:tracking-[2.1px]',
      active ? navPillActiveClass : navPillInactiveClass,
    )

  const isActive = (href: string) => {
    if (!activePath) return false
    const normalize = (value: string) => value.replace(/\/$/, '')
    const current = normalize(activePath)
    const target = normalize(href)
    if (current === target) return true
    // Root help/support tabs should not stay active on nested article URLs.
    if (
      target.endsWith('/help') ||
      target.endsWith('/support') ||
      target === 'https://help.wow.onl' ||
      target === 'https://support.wow.onl' ||
      target === '/help' ||
      target === '/support'
    ) {
      return current === target
    }
    return current.startsWith(`${target}/`)
  }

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
        <div className="mx-auto w-full max-w-[1370px] min-w-0">
          <nav
            className="relative flex w-full min-w-0 flex-wrap items-center justify-between gap-2 rounded-radius-sm bg-white p-[10px] dark:bg-[#1F1F1F]"
            aria-label={navbar.mainNavigation}
            data-nav-open={mobileLinksOpen ? 'true' : undefined}
          >
            {/* Desktop: Superagency logo. Mobile: hamburger takes this slot instead. */}
            <a
              href={siteHome}
              className="relative z-[1001] order-1 hidden min-w-0 max-w-[16.8125rem] shrink-0 items-center overflow-visible ps-2 md:flex md:ps-3 lg:ps-5"
              aria-label="WOW Superagency"
            >
              <WowSuperagencyLogo className={navbarSuperagencyLogoClass} />
            </a>

            <button
              type="button"
              className="relative z-[1001] order-1 inline-flex size-[52px] shrink-0 items-center justify-center rounded-radius-sm text-secondary transition hover:bg-primary-50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:hidden dark:text-backgroundBody dark:hover:bg-[#2D2B52] dark:hover:text-white"
              aria-label={mobileLinksOpen ? navbar.closeMenu : navbar.openMenu}
              aria-expanded={mobileLinksOpen}
              aria-controls={mobileMenuId}
              onClick={() => {
                setMobileLinksOpen((open) => !open)
                setActionMenuOpen(false)
              }}
            >
              {mobileLinksOpen ? (
                <X className="size-7" strokeWidth={1.5} aria-hidden />
              ) : (
                <Menu className="size-7" strokeWidth={1.5} aria-hidden />
              )}
            </button>

            <ul className="order-4 hidden min-w-0 flex-1 items-center justify-center md:order-2 md:flex md:gap-0 lg:gap-1 xl:gap-0">
              {links.map((link) => (
                <li key={link.id} className="shrink">
                  <a href={link.href} className={pillClass(isActive(link.href))}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="order-2 ml-auto flex items-center gap-2 md:order-3 md:ml-0">
              <a
                href={homeHref}
                className="relative z-[1001] inline-flex size-[52px] shrink-0 items-center justify-center rounded-radius-sm text-secondary transition hover:bg-primary-50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:size-[56px] lg:size-[65px] xl:size-[79px] dark:text-backgroundBody dark:hover:bg-[#2D2B52] dark:hover:text-white"
                aria-label={homeLabel}
              >
                <House
                  className="size-7 md:size-8 lg:size-9 xl:size-10"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </a>

              <div
                className="relative z-[1002] flex"
                ref={actionMenuRef}
                onMouseEnter={openActionMenuOnDesktop}
                onMouseLeave={closeActionMenuOnDesktop}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (window.innerWidth < 768) {
                      setActionMenuOpen((open) => !open)
                      setMobileLinksOpen(false)
                    }
                  }}
                  className={cn(actionBtnClass, actionMenuOpen && 'bg-primary/80')}
                  aria-label={actionMenuOpen ? navbar.closeActions : navbar.openActions}
                  aria-expanded={actionMenuOpen}
                >
                  {mainIcon}
                </button>

                {actionMenuOpen ? (
                  <div className="absolute -left-[6px] top-full z-50 flex flex-col gap-2 rounded-bl-lg rounded-br-lg bg-white p-2 dark:bg-dark">
                    <NavbarActionMenuItem hint="WOW Superagency">
                      <a
                        href={siteHome}
                        className={actionBtnClass}
                        aria-label="WOW Superagency"
                        onClick={() => setActionMenuOpen(false)}
                      >
                        <NavbarParentHomeIcon className={actionMenuIconClass} />
                      </a>
                    </NavbarActionMenuItem>

                    {mounted ? (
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
                    ) : null}

                    <NavbarActionMenuItem hint={navbar.languageHint}>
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

                    <NavbarActionMenuItem hint={navbar.chatHint}>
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
                ) : null}
              </div>
            </div>

            <ul
              id={mobileMenuId}
              className={cn(
                'order-5 w-full flex-col gap-1 border-t border-[#1515151A] pt-2 md:hidden dark:border-[#EDF0F51A]',
                mobileLinksOpen ? 'flex' : 'hidden',
              )}
            >
              {links.map((link) => (
                <li key={link.id}>
                  <a href={link.href} className={pillClass(isActive(link.href))}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </motion.header>

      {/* Reserve space for fixed header (matches Superagency chrome rhythm). */}
      <div
        className="h-[72px] w-full shrink-0 md:h-[80px] lg:h-[90px] xl:h-[104px]"
        aria-hidden
      />

      <HelpSupportLanguageSwitcher
        open={languageOpen}
        onOpenChange={setLanguageOpen}
        dictionary={languageSwitcher}
        alternates={alternates}
      />
    </>
  )
}
