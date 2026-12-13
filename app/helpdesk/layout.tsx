import type { ReactNode } from 'react'

import '@/app/helpdesk/helpdesk-theme.css'

export const metadata = {
  title: 'Support Inbox · Software WOW',
  robots: { index: false, follow: false },
}

export default function HelpdeskLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="helpdesk-shell">{children}</body>
    </html>
  )
}
