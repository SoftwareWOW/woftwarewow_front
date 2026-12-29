'use client'

import brandIcons from '@/data/brand-icons.json'
import { addCollection, Icon, type IconifyJSON } from '@iconify/react'

// Only the logos this site uses. After adding a new icon name run `npm run icons`;
// until then Iconify loads that one logo from its public API.
for (const collection of brandIcons as unknown as IconifyJSON[]) addCollection(collection)

export { Icon }
