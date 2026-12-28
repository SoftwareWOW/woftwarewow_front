import type { ReactNode } from 'react'

import '@/app/helpdesk/helpdesk-theme.css'
import { AdminThemeHead } from '@/components/wow/admin/AdminControls'

export const metadata = {
  title: 'Support Inbox · WOW Superagency',
  robots: { index: false, follow: false },
}

export default function HelpdeskLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <AdminThemeHead />
      </head>
      <body className="helpdesk-shell">{children}</body>
    </html>
  )
}
