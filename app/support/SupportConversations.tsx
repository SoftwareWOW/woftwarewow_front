'use client'

import { HelpdeskConversations } from 'better-helpdesk/widget'

/** Helpdesk widget theme prop only accepts `auto` in this version. */
export function SupportConversations() {
  return <HelpdeskConversations inbox="support" locale="en" api="/api/helpdesk" theme="auto" />
}
