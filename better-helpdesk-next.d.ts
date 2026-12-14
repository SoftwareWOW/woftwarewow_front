declare module 'better-helpdesk/next' {
  // Next config shape varies; keep this loose so next.config.ts typechecks.
  export function withHelpdesk<T extends object = object>(nextConfig?: T): T
}
