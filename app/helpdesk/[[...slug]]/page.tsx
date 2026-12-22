import { HelpdeskAdmin } from 'better-helpdesk/admin'
import { headers } from 'next/headers'

import HelpdeskAgentAttachments from '@/components/wow/helpdesk/HelpdeskAgentAttachments'
import HelpdeskAgentGate from '@/components/wow/helpdesk/HelpdeskAgentGate'
import { identify } from '@/lib/helpdesk-identify'
import { helpdeskAttachmentsEnabled } from '@/lib/helpdesk-private-storage'

export const dynamic = 'force-dynamic'

export default async function HelpdeskPage() {
  const request = new Request('http://localhost/', { headers: await headers() })
  const identity = await identify(request)

  if (!identity?.isAgent) {
    return <HelpdeskAgentGate />
  }

  return (
    <>
      <HelpdeskAdmin api="/api/helpdesk" basePath="/helpdesk" locale="en" />
      <HelpdeskAgentAttachments enabled={helpdeskAttachmentsEnabled()} />
    </>
  )
}
