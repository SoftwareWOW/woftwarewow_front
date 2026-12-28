import { HelpdeskAdmin } from 'better-helpdesk/admin'
import { headers } from 'next/headers'
import { after } from 'next/server'

import { AdminControls } from '@/components/wow/admin/AdminControls'
import HelpdeskAgentGate from '@/components/wow/helpdesk/HelpdeskAgentGate'
import { warmHelpdesk } from '@/lib/helpdesk'
import { identify } from '@/lib/helpdesk-identify'

export const dynamic = 'force-dynamic'

export default async function HelpdeskPage() {
  // Connects to the database while the agent signs in, so the inbox does not have to wait for it.
  after(warmHelpdesk)

  const request = new Request('http://localhost/', { headers: await headers() })
  const identity = await identify(request)

  if (!identity?.isAgent) {
    return (
      <>
        <AdminControls floating />
        <HelpdeskAgentGate />
      </>
    )
  }

  return (
    <>
      <header className="helpdesk-bar">
        <p>Support inbox</p>
        <AdminControls signOut="support" />
      </header>
      {/* HelpdeskAdmin draws nothing until its first answer; the message goes away once it does. */}
      <div>
        <p className="helpdesk-loading" role="status">
          Loading your inbox…
        </p>
        <HelpdeskAdmin api="/api/helpdesk" basePath="/helpdesk" locale="en" />
      </div>
    </>
  )
}
