'use client'

import { useEffect, useState } from 'react'

import type { HelpTocItem } from '@/lib/help-kb/toc'

export function HelpArticleToc({ items, title }: { items: HelpTocItem[]; title: string }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActiveId(visible.target.id)
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: [0.1, 0.4, 0.7] },
    )

    for (const item of items) {
      const element = document.getElementById(item.id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [items])

  if (!items.length) return null

  return (
    <nav className="help-kb-toc" aria-labelledby="help-kb-toc-title">
      <h2 id="help-kb-toc-title">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id} className={item.depth === 3 ? 'is-nested' : undefined}>
            <a href={`#${item.id}`} className={activeId === item.id ? 'is-active' : undefined}>
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
