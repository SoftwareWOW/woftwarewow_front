/** support.wow.onl: only the portal's front page is public. Tickets and files are reached after signing in. */
export function GET() {
  const body = ['User-agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /admin', 'Disallow: /helpdesk', ''].join('\n')
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
