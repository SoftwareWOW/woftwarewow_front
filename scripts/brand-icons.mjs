/**
 * Copies only the brand logos this site uses from the Iconify packages into data/brand-icons.json.
 * The full packages are 12 MB and were downloaded by every visitor of 23 components.
 * Run `npm run icons` after adding a new "logos:…" or "simple-icons:…" name.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
const OUT = 'data/brand-icons.json'
const used = { logos: new Set(), 'simple-icons': new Set() }

for (const folder of ['app', 'components', 'data', 'lib']) {
  for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
    const file = path.join(entry.parentPath, entry.name)
    if (!entry.isFile() || !/\.(tsx?|json)$/.test(entry.name) || path.normalize(OUT) === file) continue
    for (const [, set, name] of readFileSync(file, 'utf8').matchAll(/\b(logos|simple-icons):([a-z0-9-]+)/g)) used[set].add(name)
  }
}

const collections = Object.entries(used).map(([prefix, names]) => {
  const all = require(`@iconify-json/${prefix}/icons.json`)
  const icons = {}
  const aliases = {}
  const add = (name) => {
    if (all.icons[name]) icons[name] = all.icons[name]
    else if (all.aliases?.[name]) {
      aliases[name] = all.aliases[name]
      add(all.aliases[name].parent)
    } else console.warn(`Unknown icon ${prefix}:${name}`)
  }
  ;[...names].sort().forEach(add)
  return { prefix, icons, aliases, width: all.width, height: all.height }
})

writeFileSync(OUT, `${JSON.stringify(collections)}\n`)
console.log(`${OUT}: ${collections.map((item) => `${Object.keys(item.icons).length} ${item.prefix}`).join(', ')}`)
