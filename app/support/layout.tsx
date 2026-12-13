import type { ReactNode } from 'react'

import '@/app/support/support-theme.css'

export const metadata = {
  title: 'Support · Software WOW',
  description: 'Create and track Software WOW support tickets.',
}

export default function SupportLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="support-shell">{children}</body>
    </html>
  )
}
