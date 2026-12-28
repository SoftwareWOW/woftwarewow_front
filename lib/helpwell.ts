import { createHash, timingSafeEqual } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createHelpWellHandler } from '@helpwell/core'
import { ADMIN_COOKIE, readCookie } from '@helpwell/core/api'
import type { ContentSource } from '@helpwell/core/content'
import { createDb, migrate } from '@helpwell/core/db'
import { createDashboard } from '@helpwell/dashboard'
import { createHelpCenter } from '@helpwell/helpcenter'
import { syncContent } from '@helpwell/core/search'
import { widgetAssets } from '@helpwell/widget/server'

import { isPostgresUrl, toNeonDirectUrl } from '@/lib/helpdesk-pool'
import {
  createPostgresContentSource,
  mergeRepoDocsIntoContent,
  useLocalContentDatabase,
  writeArticleToPostgres,
  type ContentDatabase,
} from '@/lib/helpwell-content-source'
import { helpCenterHref, helpCenterPublicUrl, siteHomeUrl } from '@/lib/help-support-urls'
import { ensureHelpArticleFormat } from '@/lib/help-kb/article-format'
import { ADMIN_THEME_SCRIPT, ADMIN_THEME_STYLES, adminControlsHtml } from '@/lib/admin-controls'
import { helpwellDashboardUploadMarkup } from '@/lib/helpwell-dashboard-upload'
import { createStrapiHelpwellAssetStore } from '@/lib/helpwell-strapi-assets'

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

/** Scoped Help Center skin — Superagency bg/header/radius, no shadows. Does not affect the main site. */
const WOW_HELP_SKIN = `<link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300&display=swap" rel="stylesheet" /><style id="wow-help-skin">
:root{
  --radius-sm:5px;
  --radius-md:10px;
  --radius-lg:20px;
  --font-outfit:'Outfit',sans-serif;
  /* Superagency / Tailwind tokens — override HelpWell lavender defaults */
  --hw-ground:#EDEDED !important;
  --hw-surface:#FFFFFF !important;
  --hw-inner:#EDEDED !important;
  --hw-control:#EDEDED !important;
  --hw-ink:#171717 !important;
  --hw-ink2:#666666 !important;
  --hw-muted:#808080 !important;
  --hw-hairline:#1717171a !important;
  --hw-card-edge:#1515151a !important;
  --hw-accent:#615CCE !important;
  --hw-accent-hover:#524DC0 !important;
  --hw-accent-soft:#CECCF0 !important;
  --hw-accent-line:#A8A4E0 !important;
  --hw-deep-violet:#292757 !important;
  --hw-capsule:#171717 !important;
  --hw-capsule-ink:#FFFFFF !important;
  --hw-under-lavender:#CECCF0 !important;
  --hw-under-lavender-ink:#292757 !important;
  --hw-font-ui:var(--font-outfit),'Outfit','Segoe UI',sans-serif !important;
  --hw-font-display:var(--font-outfit),'Outfit','Segoe UI',sans-serif !important;
  --hw-shadow-card:none !important;
  --hw-shadow:none !important;
  --hw-shadow-float:none !important;
  --hw-shadow-raised:none !important;
  --hw-shadow-launcher:none !important;
  --hw-radius-card:var(--radius-md) !important;
  --hw-radius-inner:var(--radius-sm) !important;
  --hw-radius-menu:var(--radius-md) !important;
  --hw-radius-control:var(--radius-sm) !important;
  --hw-radius-panel:var(--radius-md) !important;
  --hc-radius:var(--radius-sm) !important;
}
html,body,.hc-page,.hc-shell{background:#EDEDED !important;color:#171717 !important;box-shadow:none !important;font-family:var(--font-outfit),'Outfit','Segoe UI',sans-serif !important;font-weight:300 !important}
/* Body copy must stay Outfit 300 — override HelpWell defaults (400/500/600/700). */
.hc-page,.hc-shell,.hc-page :where(h1,h2,h3,h4,h5,h6,p,a,li,ul,ol,span,button,input,textarea,label,small,strong,b,em,td,th,div,nav,header,footer,section,article,time,code,pre,blockquote),
.hc-nav a,.hc-search,.hc-search input,.hc-ucard,.hc-card,.hc-list__title,.hc-ucard__title,.hc-card__title,.hc-ucard__meta,.hc-section > h2,.hc-hero h1,.hc-article h1,.hc-body,.hc-body :where(h1,h2,h3,h4,p,a,li,strong,th,td){
  font-weight:300 !important;
}
a,button,.hc-link,.hc-nav a{color:inherit}
.hc-nav a:hover,.hc-link:hover{color:#615CCE !important}
.hc-btn--primary,.hc-ask,.hc-pill--accent,.hc-badge--accent{background:#615CCE !important;color:#FFFFFF !important;border-color:#615CCE !important}
.hc-btn--primary:hover,.hc-ask:hover{background:#524DC0 !important;border-color:#524DC0 !important}
/* Exact Superagency header frame: px-[15px] pt-2 md:px-4 lg:px-8, inner 1370, nav p-[10px] */
.hc-header{
  background:transparent !important;
  backdrop-filter:none !important;
  border-bottom:0 !important;
  box-shadow:none !important;
  padding:0.5rem 15px 0 !important;
  width:100% !important;
  max-width:100% !important;
  box-sizing:border-box !important;
}
.hc-header__inner{
  max-width:1370px !important;
  width:100% !important;
  min-width:0 !important;
  margin:0 auto !important;
  padding:10px !important;
  border-radius:var(--radius-sm) !important;
  background:#FFFFFF !important;
  border:0 !important;
  box-shadow:none !important;
  display:flex !important;
  align-items:center !important;
  justify-content:space-between !important;
  gap:0.5rem !important;
  box-sizing:border-box !important;
}
.hc-home{
  display:inline-flex !important;
  align-items:center !important;
  justify-content:center !important;
  flex-shrink:0 !important;
  width:2.5rem !important;
  height:2.5rem !important;
  margin-inline-start:0.25rem !important;
  border-radius:var(--radius-sm) !important;
  color:#171717 !important;
  text-decoration:none !important;
}
.hc-home:hover{color:#615CCE !important}
.hc-home svg{width:1.25rem !important;height:1.25rem !important;display:block !important}
.hc-theme{display:none !important}
.hc-brand{
  display:inline-flex !important;
  align-items:center !important;
  min-width:0 !important;
  max-width:min(100%,16.8125rem) !important;
  margin-inline-start:0.25rem !important;
  padding-inline-end:0.5rem !important;
  overflow:hidden !important;
  text-decoration:none !important;
}
.hc-brand img,.hc-header .hc-brand img{
  height:1.25rem !important;
  width:auto !important;
  max-height:2rem !important;
  max-width:min(100%,11.25rem) !important;
  object-fit:contain !important;
  object-position:right center !important;
}
.hc-menu{
  display:none !important;
  align-items:center !important;
  justify-content:center !important;
  flex-shrink:0 !important;
  width:2.5rem !important;
  height:2.5rem !important;
  margin:0 !important;
  padding:0 !important;
  border:0 !important;
  border-radius:var(--radius-sm) !important;
  background:transparent !important;
  color:#171717 !important;
  cursor:pointer !important;
  box-shadow:none !important;
}
.hc-menu:hover{color:#615CCE !important}
.hc-menu svg{width:1.35rem !important;height:1.35rem !important}
.hc-menu .hc-menu__open{display:block !important}
.hc-menu .hc-menu__close{display:none !important}
.hc-menu[aria-expanded='true'] .hc-menu__open{display:none !important}
.hc-menu[aria-expanded='true'] .hc-menu__close{display:block !important}
.hc-nav{
  display:flex !important;
  align-items:center !important;
  gap:0.25rem !important;
  min-width:0 !important;
}
.hc-nav a{
  display:inline-flex !important;
  align-items:center !important;
  justify-content:center !important;
  padding:1rem 0.625rem !important;
  border-radius:var(--radius-sm) !important;
  font-family:var(--font-outfit),'Outfit','Segoe UI',sans-serif !important;
  font-size:10px !important;
  font-weight:300 !important;
  letter-spacing:1px !important;
  text-transform:uppercase !important;
  line-height:normal !important;
  white-space:nowrap !important;
}
.hc-theme{
  width:auto !important;
  height:auto !important;
  padding:1rem 0.625rem !important;
  border-radius:var(--radius-sm) !important;
  line-height:normal !important;
}
.hc-header__label,.hc-badge,.hc-pill,.hc-ask{
  border-radius:var(--radius-sm) !important;
}
.hc-search,.hc-card,.hc-ucard,.hc-hero,.hc-hub-hero .hc-search,.hc-body img{
  box-shadow:none !important;
  border-radius:var(--radius-md) !important;
}
.hc-card__icon{
  border-radius:var(--radius-sm) !important;
}
/* Mobile: home | logo | hamburger on one row; links stack when open */
@media (max-width:767px){
  .hc-header__inner{
    flex-wrap:wrap !important;
    row-gap:0.25rem !important;
  }
  .hc-home{order:1 !important}
  .hc-brand{
    order:2 !important;
    margin-inline-start:auto !important;
    margin-inline-end:0 !important;
    max-width:min(100%,9.5rem) !important;
    padding-inline-end:0.25rem !important;
  }
  .hc-brand img,.hc-header .hc-brand img{
    max-width:min(100%,9.5rem) !important;
  }
  .hc-menu{display:inline-flex !important;order:3 !important}
  .hc-nav{
    order:4 !important;
    display:none !important;
    width:100% !important;
    flex-direction:column !important;
    align-items:stretch !important;
    gap:0.15rem !important;
    padding:0.25rem 0 0.15rem !important;
    border-top:1px solid #1717171a !important;
  }
  .hc-header__inner[data-nav-open] .hc-nav{display:flex !important}
  .hc-nav a{
    width:100% !important;
    justify-content:flex-start !important;
    padding:0.85rem 0.75rem !important;
    white-space:normal !important;
  }
}
@media (min-width:640px){
  .hc-home{width:2.75rem !important;height:2.75rem !important}
  .hc-home svg{width:1.35rem !important;height:1.35rem !important}
  .hc-menu{width:2.75rem !important;height:2.75rem !important}
  .hc-brand img,.hc-header .hc-brand img{height:1.5rem !important;max-width:12.5rem !important}
}
@media (min-width:768px){
  .hc-header{padding-left:1rem !important;padding-right:1rem !important}
  .hc-menu{display:none !important}
  .hc-header__inner .hc-nav{order:3 !important;display:flex !important;flex-direction:row !important;width:auto !important;border-top:0 !important;padding:0 !important}
  .hc-header__inner .hc-brand{order:4 !important;margin-inline-start:0.25rem !important}
  .hc-brand{max-width:16.8125rem !important;padding-inline-end:0.75rem !important;overflow:visible !important}
  .hc-brand img,.hc-header .hc-brand img{height:1.75rem !important;max-height:2rem !important;max-width:14rem !important}
  .hc-nav a,.hc-theme{padding:18px 0.75rem !important}
}
@media (min-width:1024px){
  .hc-header{padding-left:2rem !important;padding-right:2rem !important}
  .hc-brand{padding-inline-end:1.25rem !important}
  .hc-brand img,.hc-header .hc-brand img{height:2rem !important;max-height:34px !important;max-width:16.8125rem !important}
  .hc-nav a,.hc-theme{padding:1.25rem 1.25rem !important;font-size:12px !important;letter-spacing:1.4px !important}
}
@media (min-width:1280px){
  .hc-brand img,.hc-header .hc-brand img{height:34px !important;max-width:16.8125rem !important}
  .hc-nav a,.hc-theme{padding:24px 2rem !important;font-size:14px !important;letter-spacing:2.1px !important}
}
/* Force light theme always — no system/dark bleed into cards/search */
:root,:root[data-hw-theme='dark'],:root[data-hw-theme='light']{
  --hw-ground:#EDEDED !important;
  --hw-surface:#FFFFFF !important;
  --hw-inner:#EDEDED !important;
  --hw-control:#FFFFFF !important;
  --hw-ink:#171717 !important;
  --hw-ink2:#666666 !important;
  --hw-muted:#808080 !important;
  --hw-hairline:#1717171a !important;
  --hw-card-edge:#1515151a !important;
  --hw-capsule:#171717 !important;
  --hw-capsule-ink:#FFFFFF !important;
  color-scheme:light !important;
}
html,body,.hc-page,.hc-shell{background:#EDEDED !important;color:#171717 !important}
.hc-header__inner{background:#FFFFFF !important}
.hc-home{color:#171717 !important}
.hc-search,.hc-card,.hc-ucard,.hc-hub-hero .hc-search{
  background:#FFFFFF !important;
  color:#171717 !important;
  border-color:#1515151a !important;
}
.hc-search input,.hc-hub-hero .hc-search input{color:#171717 !important;caret-color:#171717 !important}
.hc-search input::placeholder{color:#808080 !important}
.hc-ucard__title,.hc-card__title,.hc-list__title{color:#171717 !important}
.hc-ucard__meta,.hc-card__meta,.hc-muted{color:#808080 !important}
.hc-logo--dark{display:none !important}
.hc-logo--light{display:block !important}
</style>
<script>
(function(){
  try{
    document.documentElement.setAttribute('data-hw-theme','light');
    localStorage.setItem('hw-theme','light');
    localStorage.setItem('hc-theme','light');
  }catch(e){}
  function bindHelpNav(){
    var btn=document.querySelector('.hc-menu');
    var inner=document.querySelector('.hc-header__inner');
    if(!btn||!inner||btn.getAttribute('data-bound')==='1')return;
    btn.setAttribute('data-bound','1');
    btn.addEventListener('click',function(){
      var open=inner.getAttribute('data-nav-open')==='true';
      if(open){
        inner.removeAttribute('data-nav-open');
        btn.setAttribute('aria-expanded','false');
      }else{
        inner.setAttribute('data-nav-open','true');
        btn.setAttribute('aria-expanded','true');
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bindHelpNav);
  else bindHelpNav();
})();
</script>`

function wowHelpHomeHtml(): string {
  const helpHome = helpCenterHref()
  return `<a class="hc-home" href="${helpHome}" aria-label="Home"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg></a>`
}

function wowHelpBrandHtml(): string {
  const siteHome = siteHomeUrl()
  return `<a class="hc-brand" href="${siteHome}" aria-label="WOW Superagency"><img class="hc-logo--light" src="/images/logo/Superagency%20Standard.svg" alt="WOW Superagency" /><img class="hc-logo--dark" src="/images/logo/Superagency%20White.svg" alt="WOW Superagency" /></a>`
}

const WOW_HELP_MENU = `<button type="button" class="hc-menu" aria-label="Menu" aria-expanded="false" aria-controls="hc-nav"><svg class="hc-menu__open" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="hc-menu__close" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`

async function withWowHelpSkin(response: Response): Promise<Response> {
  const type = response.headers.get('content-type') ?? ''
  if (!type.includes('text/html')) return response

  let html = await response.text()
  if (html.includes('</head>')) {
    html = html.replace('</head>', `${WOW_HELP_SKIN}</head>`)
  } else {
    html = `${WOW_HELP_SKIN}${html}`
  }

  // Left: Home → help public URL. Right: Superagency logo → landing. Remove theme + "Back to …".
  const helpHome = wowHelpHomeHtml()
  const helpBrand = wowHelpBrandHtml()
  html = html.replace(/<a class="hc-brand"[^>]*>[\s\S]*?<\/a>/, helpHome)
  html = html.replace(/<button type="button" class="hc-theme"[\s\S]*?<\/button>/, '')
  html = html.replace(/<a\b[^>]*>\s*Back to\s+[^<]*<\/a>/gi, '')
  html = html.replace(/<nav\b([^>]*)>/i, (_match, attrs: string) => {
    const cleaned = String(attrs).replace(/\sid=(["'])[\s\S]*?\1/i, '')
    return `<nav id="hc-nav"${cleaned}>`
  })
  if (html.includes('</nav>')) {
    html = html.replace(/<\/nav>/, `</nav>${helpBrand}${WOW_HELP_MENU}`)
  } else if (html.includes('</div>\n</header>') || html.includes('</div></header>')) {
    html = html.replace(
      /(<div class="hc-header__inner">[\s\S]*?)(<\/div>\s*<\/header>)/,
      `$1${helpBrand}${WOW_HELP_MENU}$2`,
    )
  }

  // When Help is on a dedicated host, rewrite internal /help/... links to clean public paths.
  const publicRoot = helpCenterPublicUrl()
  if (!publicRoot.startsWith('/')) {
    html = html.replace(/(href|action)=(["'])\/help(\/[^"']*|)\2/gi, (_m, attr, q, rest) => {
      const path = rest || ''
      return `${attr}=${q}${publicRoot}${path}${q}`
    })
  }
  html = html.replace(/<html\b([^>]*)>/i, (_match, attrs: string) => {
    const cleaned = String(attrs)
      .replace(/\sdata-hw-theme=(["'])[\s\S]*?\1/i, '')
      .replace(/\sclass=(["'])([\s\S]*?)\1/i, (_c, q, cls) => {
        const next = String(cls)
          .split(/\s+/)
          .filter((token: string) => token && token !== 'dark')
          .join(' ')
        return next ? ` class=${q}${next}${q}` : ''
      })
    return `<html${cleaned} data-hw-theme="light">`
  })

  // Product name leftovers from HelpWell defaults.
  html = html.replaceAll('SoftwareWOW', 'WOW Superagency')
  html = html.replaceAll('Software WOW', 'WOW Superagency')

  // Remove HelpWell credit + "Contact support" footer / stuck / rating CTAs.
  html = html.replace(/<span class="hc-credit"[\s\S]*?<\/span>/gi, '')
  html = html.replace(/<a class="hc-footer__contact"[^>]*>[\s\S]*?<\/a>/gi, '')
  html = html.replace(/<a class="hc-stuck__mail"[^>]*>[\s\S]*?<\/a>/gi, '')
  html = html.replace(/<p class="hc-rate__contact"[^>]*>[\s\S]*?<\/p>/gi, '')
  html = html.replace(/<footer class="hc-footer"\s*>\s*<\/footer>/gi, '')

  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(html, { status: response.status, statusText: response.statusText, headers })
}

/**
 * Persist articles for the dashboard editor, always in the database and never in the repo:
 * Neon when live (HELPWELL_DATABASE_URL), the embedded database under helpwell/data locally.
 */
async function writeArticle(path: string, markdown: string) {
  await writeArticleToPostgres(path, ensureHelpArticleFormat(path, markdown))
}

/** Drop localhost / loopback absolute URLs so prod never inherits .env.example values. */
function publicAbsoluteUrl(raw: string | undefined, fallback?: string): string | undefined {
  const value = raw?.trim()
  if (!value) return fallback
  if (/localhost|127\.0\.0\.1/i.test(value)) return fallback
  return value
}

async function resolveContentSource(): Promise<ContentSource> {
  const content = await createPostgresContentSource()
  // Seed / refresh repo docs without clobbering dashboard-authored paths.
  await mergeRepoDocsIntoContent(DOCS)
  return content
}

function helpwellCreateDbUrl(): string | undefined {
  const raw = process.env.HELPWELL_DATABASE_URL?.trim()
  if (!raw) return undefined
  if (!isPostgresUrl(raw)) return raw
  // Strip channel_binding and use Neon direct host (not -pooler) for migrate.
  return toNeonDirectUrl(raw)
}

function isTransientDbError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error)
  return /ECONNRESET|ECONNREFUSED|ETIMEDOUT|connection terminated|timeout|Connection ended|sorry, too many clients/i.test(
    message,
  )
}

async function openHelpwellDb(isProduction: boolean) {
  const url = helpwellCreateDbUrl()
  // Neon migrate often ECONNRESET via the pooler; local defaults to pglite.
  const useNeon = Boolean(url) && (isProduction || process.env.HELPWELL_FORCE_NEON === '1')

  if (useNeon && url) {
    try {
      const handle = await createDb({ url })
      await migrate(handle.db)
      return handle
    } catch (error) {
      if (!isTransientDbError(error)) throw error
      await new Promise((resolve) => setTimeout(resolve, 1000))
      try {
        const handle = await createDb({ url })
        await migrate(handle.db)
        return handle
      } catch (retryError) {
        if (isProduction) throw retryError
        console.warn(
          '[helpwell] Neon connection failed locally; falling back to embedded pglite under helpwell/data.',
          retryError instanceof Error ? retryError.message : retryError,
        )
      }
    }
  } else if (!isProduction && url) {
    console.warn(
      '[helpwell] Using embedded pglite (set HELPWELL_FORCE_NEON=1 to use HELPWELL_DATABASE_URL locally).',
    )
  }

  if (isProduction) {
    throw new Error(
      'HELPWELL_DATABASE_URL must be set to a Neon/Postgres URL in production. Embedded/local HelpWell storage is not allowed on Vercel.',
    )
  }

  // createDb({}) still reads HELPWELL_DATABASE_URL from env — pass an explicit pglite URL.
  const pgliteUrl = `pglite://${join(process.cwd(), 'helpwell', 'data')}`
  const handle = await createDb({ url: pgliteUrl })
  await migrate(handle.db)
  useLocalContentDatabase((handle.db as unknown as { $client: ContentDatabase }).$client)
  return handle
}

async function start() {
  const { isProductionRuntime } = await import('@/lib/is-production')
  const isProduction = isProductionRuntime()
  if (isProduction && !process.env.HELPWELL_DATABASE_URL?.trim()) {
    throw new Error(
      'HELPWELL_DATABASE_URL must be set to a Neon/Postgres URL in production. Embedded/local HelpWell storage is not allowed on Vercel.',
    )
  }

  const { db } = await openHelpwellDb(isProduction)
  const content = await resolveContentSource()
  try {
    await syncContent(db, content, {
      media: { apiPath: '/api/helpwell', screenshots: '_screenshots' },
    })
  } catch (error) {
    console.warn(
      '[helpwell] Content index sync failed; Help Center will keep the previous index.',
      error instanceof Error ? error.message : error,
    )
  }

  const helpRoot = helpCenterPublicUrl()
  // HelpWell requires an absolute publicUrl when set; path mounts like /help stay unset locally.
  const helpPublicUrl = helpRoot.startsWith('http') ? helpRoot : publicAbsoluteUrl(process.env.HELPWELL_PUBLIC_URL)
  const appOrigin = siteHomeUrl()

  const media = { docs: 'docs', screenshots: 'docs/_screenshots' } as const
  const assetStore = createStrapiHelpwellAssetStore()

  return {
    db,
    content,
    api: createHelpWellHandler({
      db,
      basePath: '/api/helpwell',
      // Serves the widget at /api/helpwell/assets/loader.js when requested.
      // Not mounted globally on the main site (keeps WOW AI undisturbed).
      assets: widgetAssets(),
      instructions: read('helpwell/instructions.md'),
      playbook: read('helpwell/playbook.md'),
      media,
      content,
      assetStore,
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
      // Suppress HelpWell "Contact support" mailto (WOW uses /support instead).
      humanSupport: true,
      creditRequired: () => false,
      media,
      content,
    }),
    dashboard: createDashboard({
      db,
      basePath: '/admin/helpwell',
      apiPath: '/api/helpwell',
      isAdmin,
      adminToken: adminToken(),
      writeArticle,
      content,
      assetStore,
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
/**
 * Light and dark follow the admin's own choice instead of the computer's: admin-theme.js always sets
 * data-hw-theme, and the rules HelpWell keeps for a dark computer now apply to that.
 */
function withAdminTheme(html: string, signedIn: boolean): string {
  const themed = html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (style) =>
      style
        .replace(/@media\s*\(prefers-color-scheme:\s*dark\)/g, '@media all')
        .replace(/:root:not\(\[data-hw-theme=(['"])light\1\]\)/g, ":root[data-hw-theme='dark']"),
    )
    .replace(
      /<\/head>/i,
      `<link rel="stylesheet" href="${ADMIN_THEME_STYLES}"><script src="${ADMIN_THEME_SCRIPT}"></script></head>`,
    )
  const controls = adminControlsHtml(signedIn ? 'help' : undefined)
  const header = /<header class="db-top\b[\s\S]*?<\/header>/.exec(themed)
  if (!header) {
    return themed.replace(
      /<\/body>/i,
      () => `<div class="wow-admin-controls wow-admin-controls--floating">${controls}</div></body>`,
    )
  }
  const end = header.index + header[0].length - '</header>'.length
  return `${themed.slice(0, end)}<div class="wow-admin-controls">${controls}</div>${themed.slice(end)}`
}

/** HelpWell's locked dashboard page includes mount instructions meant for developers. */
function stripHelpwellGateHelp(html: string): string {
  return html
    .replace(/<p>\s*HelpWell does not have its own accounts\.[\s\S]*?<\/p>/i, '')
    .replace(/<pre class="db-code"[^>]*>\s*createDashboard\(\{[\s\S]*?<\/pre>/i, '')
}

export const dashboard = async (request: Request) => {
  const response = await (await getHelpWell()).dashboard(request)
  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('text/html')) return response

  const html = await response.text()
  let injected = withAdminTheme(stripHelpwellGateHelp(html), isAdmin(request))
  const closed = html.includes('This dashboard is closed')
  if (injected.includes('id="db-editor"')) {
    injected = injected.replace(/<\/body>/i, `${helpwellDashboardUploadMarkup()}</body>`)
  }
  if (!closed && !injected.includes('/admin/helpwell/knowledge')) {
    injected = injected.replace(
      /<\/body>/i,
      `<a href="/admin/helpwell/knowledge" style="position:fixed;right:16px;bottom:16px;z-index:40;padding:10px 14px;border-radius:8px;background:#615cce;color:#fff;text-decoration:none;font:14px/1.2 Outfit,sans-serif">Help metadata</a></body>`,
    )
  }
  const headers = new Headers(response.headers)
  headers.delete('content-length')
  return new Response(injected, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}
