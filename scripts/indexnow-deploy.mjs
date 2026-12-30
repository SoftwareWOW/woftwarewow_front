/**
 * After a production deployment: asks the live site to compare its public pages with what search engines were last
 * told, and to report the ones whose content changed. Run by .github/workflows/indexnow.yml, or by hand:
 *
 *   INDEXNOW_WEBHOOK_SECRET=… npm run indexnow:deploy
 */
const site = 'https://wow.onl'
const secret = process.env.INDEXNOW_WEBHOOK_SECRET?.trim()
if (!secret) {
  console.error('INDEXNOW_WEBHOOK_SECRET is not set.')
  process.exit(1)
}

const totals = { sent: 0, failed: 0, baseline: 0 }
let from = 0
while (from !== null) {
  let answer
  for (let attempt = 1; !answer; attempt++) {
    try {
      const response = await fetch(`${site}/api/indexnow/deploy`, {
        method: 'POST',
        headers: { authorization: `Bearer ${secret}`, 'content-type': 'application/json' },
        body: JSON.stringify({ from }),
        signal: AbortSignal.timeout(90_000),
      })
      if (response.status === 401) {
        console.error('The secret does not match INDEXNOW_WEBHOOK_SECRET in Vercel.')
        process.exit(1)
      }
      if (!response.ok) throw new Error(`answers ${response.status}`)
      answer = await response.json()
    } catch (error) {
      console.warn(`From ${from}, attempt ${attempt}: ${error.message}`)
      if (attempt === 3) process.exit(1)
      await new Promise((resolve) => setTimeout(resolve, 10_000 * attempt))
    }
  }
  if (answer.disabled) {
    console.log('IndexNow is switched off on this deployment.')
    break
  }
  totals.sent += answer.sent.length
  totals.failed += answer.failed.length
  totals.baseline += answer.baseline
  for (const url of answer.sent) console.log(`sent ${url}`)
  from = answer.next
}
console.log(`${totals.sent} changed page(s) sent, ${totals.failed} left for the daily retry, ${totals.baseline} recorded for the first time.`)
