import { createFileContentSource, type ContentSource } from '@helpwell/core/content'
import type { Db } from '@helpwell/core/db'

import { getHelpWell } from '@/lib/helpwell'
import {
  createPostgresContentSource,
  helpwellUsesPostgresContent,
} from '@/lib/helpwell-content-source'

export async function getHelpKbRuntime(): Promise<{ db: Db; content: ContentSource }> {
  const started = await getHelpWell()
  if (started.content) return { db: started.db, content: started.content }

  if (helpwellUsesPostgresContent() && process.env.HELPWELL_FORCE_NEON === '1') {
    return { db: started.db, content: await createPostgresContentSource() }
  }

  return {
    db: started.db,
    content: createFileContentSource({ docs: 'docs', screenshots: 'docs/_screenshots' }),
  }
}
