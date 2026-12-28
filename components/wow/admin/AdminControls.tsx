import { ADMIN_THEME_SCRIPT, ADMIN_THEME_STYLES, adminControlsHtml } from '@/lib/admin-controls'

/** For <head> of an admin page. The script must run before the page is drawn, so it is not deferred. */
export function AdminThemeHead() {
  return (
    <>
      <link rel="stylesheet" href={ADMIN_THEME_STYLES} />
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src={ADMIN_THEME_SCRIPT} />
    </>
  )
}

/** Light / dark, and sign out when `signOut` says of which admin. */
export function AdminControls({ signOut, floating }: { signOut?: 'support' | 'help'; floating?: boolean }) {
  return (
    <div
      className={['wow-admin-controls', floating && 'wow-admin-controls--floating'].filter(Boolean).join(' ')}
      dangerouslySetInnerHTML={{ __html: adminControlsHtml(signOut) }}
    />
  )
}
