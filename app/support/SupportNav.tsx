'use client'

import { House, Menu, X } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { navbarBrandLogo } from '@/components/wow/nav/nav-brand-assets'

type SupportNavProps = {
  helpUrl: string
  supportUrl: string
  siteUrl: string
}

export function SupportNav({ helpUrl, supportUrl, siteUrl }: SupportNavProps) {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia('(min-width: 768px)').matches) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header className="support-page__nav" data-nav-open={open ? 'true' : undefined}>
      <a className="support-page__home" href={supportUrl} aria-label="Home">
        <House className="support-page__home-icon" strokeWidth={1.5} aria-hidden />
      </a>

      <a className="support-page__logo-link" href={siteUrl} aria-label="WOW Superagency">
        {/* eslint-disable-next-line @next/next/no-img-element -- brand SVG mark */}
        <img
          src={navbarBrandLogo.light}
          alt="WOW Superagency"
          className="support-page__logo support-page__logo--light"
          decoding="async"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- brand SVG mark */}
        <img
          src={navbarBrandLogo.dark}
          alt="WOW Superagency"
          className="support-page__logo support-page__logo--dark"
          decoding="async"
        />
      </a>

      <button
        type="button"
        className="support-page__menu"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X className="support-page__menu-icon" strokeWidth={1.5} aria-hidden />
        ) : (
          <Menu className="support-page__menu-icon" strokeWidth={1.5} aria-hidden />
        )}
      </button>

      <nav id={menuId} className="support-page__nav-actions" aria-label="Support">
        <a className="support-page__link" href={helpUrl}>
          Help
        </a>
      </nav>
    </header>
  )
}
