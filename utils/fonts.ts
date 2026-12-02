import { Instrument_Serif, Outfit } from 'next/font/google'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
  preload: true,
})

/** Brand “Instrument Serif” accent — italic display face (`font-instrument` / `font-seasons`). */
const seasons = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-seasons',
  display: 'swap',
  preload: true,
})

/** @deprecated Use `outfit` — kept as alias for existing imports */
const satoshi = outfit

export { outfit, satoshi, seasons }
