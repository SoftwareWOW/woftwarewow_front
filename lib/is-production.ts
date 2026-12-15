/** True on Vercel or when NODE_ENV is production (runtime), not during local `next dev`. */
export function isProductionRuntime(): boolean {
  if (process.env.VERCEL === '1') return true
  return process.env.NODE_ENV === 'production'
}
