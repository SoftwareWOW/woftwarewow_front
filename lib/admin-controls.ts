/** Load in <head>: the script picks light or dark before the page is drawn. */
export const ADMIN_THEME_SCRIPT = '/admin-theme.js'
export const ADMIN_THEME_STYLES = '/admin-theme.css'

const icon = (path: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`

const MOON = icon('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>')
const SUN = icon(
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
)
const SIGN_OUT = `${icon('<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>')}<b>Sign out</b>`

const THEME_BUTTON = `<button type="button" data-wow-theme-toggle title="Switch between light and dark"><span data-wow-theme="dark">${MOON}<b>Dark</b></span><span data-wow-theme="light">${SUN}<b>Light</b></span></button>`

const SIGN_OUT_BUTTONS = {
  support: `<button type="button" data-wow-support-sign-out>${SIGN_OUT}</button>`,
  // HelpWell's own sign-out address. A post, so another site cannot sign anyone out.
  help: `<form method="post" action="/admin/helpwell/_admin-token/sign-out"><button type="submit">${SIGN_OUT}</button></form>`,
}

/** The buttons themselves. public/admin-theme.js makes them work, also on pages HelpWell draws. */
export function adminControlsHtml(signOut?: keyof typeof SIGN_OUT_BUTTONS): string {
  return THEME_BUTTON + (signOut ? SIGN_OUT_BUTTONS[signOut] : '')
}
