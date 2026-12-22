import type { StorageAdapter } from 'better-helpdesk'

import {
  deletePrivateHelpdeskFile,
  helpdeskDownloadUrl,
  privateHelpdeskFileExists,
  putPrivateHelpdeskFile,
  signHelpdeskUpload,
} from '@/lib/helpdesk-private-storage'

/** Better Helpdesk storage backed by private Strapi files, never public Media Library URLs. */
export function createHelpdeskStorageAdapter(): StorageAdapter {
  return {
    async presignUpload(key, opts) {
      return signHelpdeskUpload({
        key,
        contentType: opts.contentType,
        maxBytes: opts.maxBytes,
      })
    },
    async presignDownload(key, filename) {
      return helpdeskDownloadUrl(key, filename)
    },
    async put(key, body, contentType) {
      await putPrivateHelpdeskFile({
        key,
        bytes: body,
        filename: key.split('/').pop() || 'file',
        contentType,
      })
    },
    async exists(key) {
      return privateHelpdeskFileExists(key)
    },
    async delete(key) {
      await deletePrivateHelpdeskFile(key)
    },
  }
}