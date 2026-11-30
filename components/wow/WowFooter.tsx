'use client'

import type { DivisionChromeFooter } from '@/components/wow/divisions/division-chrome'
import FooterTabContent from '@/components/wow/footer/FooterTabContent'
import { footerTextTabs, type FooterTabId } from '@/components/wow/footer/footer-tab-data'
import WowFooterShell from '@/components/wow/footer/WowFooterShell'
import { WowSuperagencyLogo } from '@/components/wow/nav/WowSuperagencyLogo'
import type { Dictionary } from '@/i18n/types'
import { useMemo } from 'react'

type WowFooterProps = {
  footer: Dictionary['footer'] & { copyright?: string }
  divisionChrome?: DivisionChromeFooter
}

export default function WowFooter({ footer, divisionChrome }: WowFooterProps) {
  const copyright = divisionChrome?.copyright ?? footer.copyright ?? '© 2026 WOW Superagency'

  const tabs = useMemo(() => {
    const servicesLabel = divisionChrome?.servicesTabLabel
    if (!servicesLabel) return footerTextTabs
    return footerTextTabs.map((tab) =>
      tab.id === 'services' ? { ...tab, label: servicesLabel } : tab,
    )
  }, [divisionChrome?.servicesTabLabel])

  const footerBrand = divisionChrome?.resourcesBrand

  return (
    <WowFooterShell
      tabs={tabs}
      defaultTabId="ask"
      copyright={copyright}
      watermark={
        <WowSuperagencyLogo
          variant="watermark"
          brand={
            footerBrand
              ? {
                  light: footerBrand.logo.light,
                  dark: footerBrand.logo.dark,
                  alt: footerBrand.logoAlt,
                }
              : undefined
          }
          className="w-full max-w-[min(100%,1248px)] px-3 sm:px-5 2xl:px-6"
        />
      }
      renderPanel={(tab) => (
        <FooterTabContent tab={tab as FooterTabId} divisionChrome={divisionChrome} />
      )}
    />
  )
}
