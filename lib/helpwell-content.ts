import { getHelpWell } from '@/lib/helpwell'

/**
 * Load HelpWell HTML and return the main content + required head assets,
 * with HelpWell's own header removed so the React Superagency chrome can own the nav.
 */
export async function loadHelpCenterDocument(request: Request): Promise<{
  status: number
  statusText: string
  contentType: string
  isHtml: boolean
  bodyHtml: string
  headExtras: string
  raw: Response
}> {
  const { help } = await getHelpWell()
  const response = await help(request)
  const contentType = response.headers.get('content-type') ?? ''
  const isHtml = contentType.includes('text/html')

  if (!isHtml) {
    return {
      status: response.status,
      statusText: response.statusText,
      contentType,
      isHtml: false,
      bodyHtml: '',
      headExtras: '',
      raw: response,
    }
  }

  let html = await response.text()
  html = html.replaceAll('SoftwareWOW', 'WOW Superagency').replaceAll('Software WOW', 'WOW Superagency')

  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)
  const head = headMatch?.[1] ?? ''
  const styles = Array.from(head.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi))
    .map((match) => match[1])
    .join('\n')
  const links = Array.from(
    head.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi),
  ).map((match) => match[0])

  let body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html
  // Drop HelpWell chrome — React HelpSupportNavbar replaces it.
  body = body.replace(/<header\b[^>]*class=["'][^"']*hc-header[^"']*["'][^>]*>[\s\S]*?<\/header>/i, '')
  body = body.replace(/<a\b[^>]*>\s*Back to\s+[^<]*<\/a>/gi, '')

  const headExtras = `${links.join('\n')}${styles ? `<style id="helpwell-base">${styles}</style>` : ''}`

  return {
    status: response.status,
    statusText: response.statusText,
    contentType,
    isHtml: true,
    bodyHtml: body,
    headExtras,
    raw: response,
  }
}
