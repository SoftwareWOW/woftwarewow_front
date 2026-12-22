import { isHelpKbAdmin } from '@/lib/help-kb/admin-auth'
import {
  helpKbAttachmentMarkdown,
  listHelpKbAttachments,
  recordHelpKbAttachment,
} from '@/lib/help-kb/attachments'
import { StrapiUploadError, uploadHelpCenterFile } from '@/lib/strapi/upload'
import {
  HELP_UPLOAD_MAX_BYTES,
  HELP_UPLOAD_MAX_FILES,
  helpUploadTooLargeMessage,
} from '@/lib/strapi/upload-limits'

function unauthorized() {
  return Response.json({ error: 'Unauthorized' }, { status: 401 })
}

function asFile(value: FormDataEntryValue | null): File | null {
  return value instanceof File ? value : null
}

async function filesFromForm(form: FormData): Promise<File[]> {
  const collected: File[] = []
  for (const key of ['file', 'files']) {
    for (const entry of form.getAll(key)) {
      const file = asFile(entry)
      if (file) collected.push(file)
    }
  }
  return collected
}

export async function handleHelpKbUploadGet(request: Request): Promise<Response> {
  if (!isHelpKbAdmin(request)) return unauthorized()
  const url = new URL(request.url)
  const path = url.searchParams.get('path')
  const attachments = await listHelpKbAttachments(path)
  return Response.json({ attachments })
}

export async function handleHelpKbUploadPost(request: Request): Promise<Response> {
  if (!isHelpKbAdmin(request)) return unauthorized()

  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > HELP_UPLOAD_MAX_BYTES * HELP_UPLOAD_MAX_FILES + 64 * 1024) {
    return Response.json({ error: helpUploadTooLargeMessage() }, { status: 413 })
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return Response.json({ error: 'Send the file as a multipart upload.' }, { status: 400 })
  }

  const files = await filesFromForm(form)
  if (files.length === 0) {
    return Response.json({ error: 'Choose a file to upload.' }, { status: 400 })
  }
  if (files.length > HELP_UPLOAD_MAX_FILES) {
    return Response.json(
      { error: `Upload at most ${HELP_UPLOAD_MAX_FILES} files at a time.` },
      { status: 400 },
    )
  }

  const articlePath = String(form.get('path') ?? '').trim() || null
  const uploaded = []

  try {
    for (const file of files) {
      if (file.size > HELP_UPLOAD_MAX_BYTES) {
        return Response.json({ error: helpUploadTooLargeMessage() }, { status: 413 })
      }
      const bytes = new Uint8Array(await file.arrayBuffer())
      const stored = await uploadHelpCenterFile({
        bytes,
        filename: file.name || 'file',
        alternativeText: file.name || undefined,
      })
      const record = await recordHelpKbAttachment({
        articlePath,
        strapiFileId: stored.strapiId,
        documentId: stored.documentId,
        url: stored.url,
        name: stored.name,
        mime: stored.mime,
        kind: stored.kind,
        size: stored.size,
        width: stored.width,
        height: stored.height,
        hash: stored.hash,
        ext: stored.ext,
      })
      uploaded.push({
        ...record,
        markdown: helpKbAttachmentMarkdown(record),
      })
    }
  } catch (error) {
    if (error instanceof StrapiUploadError) {
      return Response.json({ error: error.message }, { status: error.status })
    }
    return Response.json(
      { error: 'The file could not be uploaded just now. Try again.' },
      { status: 502 },
    )
  }

  const first = uploaded[0]!
  return Response.json(
    {
      attachments: uploaded,
      path: first.strapiFileId,
      url: first.url,
      markdown: first.markdown,
      src: first.url,
    },
    { status: 201 },
  )
}

/** HelpWell dashboard image upload (`POST /admin/helpwell/knowledge/_upload`). */
export async function handleHelpwellDashboardImageUpload(request: Request): Promise<Response> {
  const response = await handleHelpKbUploadPost(request)
  if (!response.ok) {
    const payload = (await response.clone().json().catch(() => ({}))) as { error?: string }
    return Response.json(
      { error: payload.error || 'That image did not upload.' },
      { status: response.status },
    )
  }
  return response
}
