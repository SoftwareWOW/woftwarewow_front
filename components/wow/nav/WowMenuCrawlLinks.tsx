'use client'

import type { NavigationMenuItem } from './navigation-types'
import { WowNavLink } from './WowNavLink'

/**
 * The menu panels are only built when a visitor opens them, so their links were missing from the page's HTML and
 * crawlers never found the pages behind them. This holds the same links, closed like the menu itself.
 */
export default function WowMenuCrawlLinks({ items }: { items: NavigationMenuItem[] }) {
  const links = new Map<string, string>()
  for (const item of items) {
    for (const column of item.desktop.columns) {
      for (const entry of column.items) {
        const label = 'label' in entry && typeof entry.label === 'string' ? entry.label : entry.id
        if (entry.href) links.set(entry.href, label)
      }
    }
  }

  return (
    <ul hidden>
      {[...links].map(([href, label]) => (
        <li key={href}>
          <WowNavLink href={href} prefetch={false}>
            {label}
          </WowNavLink>
        </li>
      ))}
    </ul>
  )
}
