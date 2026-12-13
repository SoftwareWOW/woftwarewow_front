import { createHash, timingSafeEqual } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createHelpWellHandler } from '@helpwell/core'
import { ADMIN_COOKIE, readCookie } from '@helpwell/core/api'
import { createDb, migrate } from '@helpwell/core/db'
import { createDashboard } from '@helpwell/dashboard'
import { createHelpCenter } from '@helpwell/helpcenter'
import { widgetAssets } from '@helpwell/widget/server'

/** A file `helpwell init` wrote, or '' when it is not there. */
const read = (file: string) => {
  try {
    return readFileSync(file, 'utf8')
  } catch {
    return ''
  }
}

/** HELPWELL_ADMIN_TOKEN, when it is long enough to be a secret: 32 characters or more. */
function adminToken(): string | undefined {
  const token = process.env.HELPWELL_ADMIN_TOKEN ?? ''
  return token.length >= 32 ? token : undefined
}

const digest = (value: string) => createHash('sha256').update(value).digest()

/**
 * Who may open the dashboard and call the admin API.
 *
 * Fail-closed until replaced with the app's own admin session check.
 * While HELPWELL_ADMIN_TOKEN is unset or under 32 characters, nobody is admin.
 * A presented bearer/cookie only counts when it matches the configured token.
 */
function isAdmin(request: Request): boolean {
  const token = adminToken()
  const bearer = /^Bearer\s+(\S+)$/i.exec(request.headers.get('authorization') ?? '')?.[1]
  return [bearer, readCookie(request, ADMIN_COOKIE)].some(
    (presented) => !!token && !!presented && timingSafeEqual(digest(presented), digest(token)),
  )
}

const DOCS = join(process.cwd(), 'docs')

/** Scoped Help Center skin — Superagency bg/header, no shadows. Does not affect the main site. */
const WOW_HELP_SKIN = `<style id="wow-help-skin">
:root{
  --hw-ground:#EDEDED !important;
  --hw-surface:#FFFFFF !important;
  --hw-shadow-card:none !important;
  --hw-shadow:none !important;
}
html,body,.hc-page,.hc-shell{background:#EDEDED !important;box-shadow:none !important}
.hc-header{
  background:transparent !important;
  backdrop-filter:none !important;
  border-bottom:0 !important;
  box-shadow:none !important;
  padding:8px 12px 0 !important;
}
.hc-header__inner{
  max-width:1370px !important;
  margin:0 auto !important;
  padding:10px !important;
  border-radius:8px !important;
  background:#FFFFFF !important;
  border:0 !important;
  box-shadow:none !important;
}
.hc-search,.hc-card,.hc-ucard,.hc-hero,.hc-hub-hero .hc-search{
  box-shadow:none !important;
}
@media (prefers-color-scheme: dark){
  :root{
    --hw-ground:#171717 !important;
    --hw-surface:#1F1F1F !important;
  }
  html,body,.hc-page,.hc-shell{background:#171717 !important}
  .hc-header__inner{background:#1F1F1F !important}
}
</style>`

async function withWowHelpSkin(response: Response): Promise<Response> {
  const type = response.headers.get('content-type') ?? ''
  if (!type.includes('text/html')) return response

  const html = await response.text()
  const next = html.includes('</head>')
    ? html.replace('</head>', `${WOW_HELP_SKIN}</head>`)
    : `${WOW_HELP_SKIN}${html}`

  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(next, { status: response.status, statusText: response.statusText, headers })
}

async function writeArticle(path: string, markdown: string) {
  const file = join(DOCS, path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, markdown, 'utf8')
}

async function start() {
  const { db } = await createDb({})
  await migrate(db)

  const helpPublicUrl = process.env.HELPWELL_PUBLIC_URL?.trim() || undefined
  const appOrigin =
    process.env.HELPWELL_APP_ORIGIN?.trim() ||
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    undefined

  return {
    api: createHelpWellHandler({
      db,
      basePath: '/api/helpwell',
      // Serves the widget at /api/helpwell/assets/loader.js when requested.
      // Not mounted globally on the main site (keeps WOW AI undisturbed).
      assets: widgetAssets(),
      instructions: read('helpwell/instructions.md'),
      playbook: read('helpwell/playbook.md'),
      media: { docs: 'docs', screenshots: 'docs/_screenshots' },
      isAdmin,
      adminToken: adminToken(),
      writeArticle,
    }),
    help: createHelpCenter({
      db,
      basePath: '/help',
      apiPath: '/api/helpwell',
      // Dedicated help subdomain (e.g. https://help.wow.onl) when configured.
      publicUrl: helpPublicUrl,
      origin: appOrigin,
      // No floating HelpWell widget on the help center — avoids conflicting with WOW AI.
      widgetScriptUrl: null,
      media: { docs: 'docs', screenshots: 'docs/_screenshots' },
    }),
    dashboard: createDashboard({
      db,
      basePath: '/admin/helpwell',
      apiPath: '/api/helpwell',
      isAdmin,
      adminToken: adminToken(),
      writeArticle,
      readInstructions: async () => read('helpwell/instructions.md'),
      writeInstructions: async (value) => {
        await writeFile(join(process.cwd(), 'helpwell/instructions.md'), value, 'utf8')
      },
      readPlaybook: async () => read('helpwell/playbook.md'),
      writePlaybook: async (value) => {
        await writeFile(join(process.cwd(), 'helpwell/playbook.md'), value, 'utf8')
      },
      readEvalCases: async () => read('helpwell/evals.json'),
    }),
  }
}

const cache = globalThis as typeof globalThis & {
  __helpwell?: ReturnType<typeof start>
}

/** HelpWell, opened and migrated on the first request, never on import. */
export function getHelpWell(): ReturnType<typeof start> {
  cache.__helpwell ??= start().catch((error: unknown) => {
    cache.__helpwell = undefined
    throw error
  })
  return cache.__helpwell
}

export const api = async (request: Request) => (await getHelpWell()).api(request)
export const help = async (request: Request) =>
  withWowHelpSkin(await (await getHelpWell()).help(request))
export const dashboard = async (request: Request) => (await getHelpWell()).dashboard(request)
