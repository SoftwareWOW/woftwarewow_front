import { HelpWellError } from '@helpwell/core'
import type { AssetStore } from '@helpwell/core/content'

import { recordHelpKbAttachment } from '@/lib/help-kb/attachments'
import { StrapiUploadError, uploadHelpCenterFile } from '@/lib/strapi/upload'
import { HELP_UPLOAD_MAX_BYTES, helpUploadTooLargeMessage } from '@/lib/strapi/upload-limits'

/** HelpWell editor/import images go to Strapi; Neon keeps URL + file id only. */
export function createStrapiHelpwellAssetStore(): AssetStore {
  return {
    async put(asset) {
      try {
        if (asset.bytes.byteLength > HELP_UPLOAD_MAX_BYTES) {
          throw new HelpWellError('bad_request', 'Help Center image over host limit', {
            publicMessage: helpUploadTooLargeMessage(),
            details: { reason: 'too_large' },
          })
        }

        const uploaded = await uploadHelpCenterFile({
          bytes: asset.bytes,
          filename: asset.path.split('/').pop() || `image.${asset.contentType.split('/')[1]}`,
        })

        await recordHelpKbAttachment({
          strapiFileId: uploaded.strapiId,
          documentId: uploaded.documentId,
          url: uploaded.url,
          name: uploaded.name,
          mime: uploaded.mime,
          kind: uploaded.kind,
          size: uploaded.size,
          width: uploaded.width,
          height: uploaded.height,
          hash: uploaded.hash,
          ext: uploaded.ext,
        })

        return { url: uploaded.url }
      } catch (error) {
        if (error instanceof HelpWellError) throw error
        if (error instanceof StrapiUploadError) {
          throw new HelpWellError('bad_request', error.message, {
            publicMessage: error.message,
            details: { reason: error.status === 413 ? 'too_large' : 'type' },
          })
        }
        throw new HelpWellError('internal', 'Help Center image upload failed', {
          publicMessage: 'The image could not be saved just now. Try again.',
          cause: error,
        })
      }
    },
  }
}
