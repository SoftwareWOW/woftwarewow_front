import {
  HELP_UPLOAD_MAX_BYTES,
  HELP_UPLOAD_MAX_FILES,
  helpUploadAcceptAttribute,
} from '@/lib/strapi/upload-limits'

/** Dashboard-only markup. Script is same-origin so HelpWell CSP can load it. */
export function helpwellDashboardUploadMarkup(): string {
  const accept = helpUploadAcceptAttribute()
  const maxMb = Math.round(HELP_UPLOAD_MAX_BYTES / (1024 * 1024))
  return `<div id="wow-help-uploads" hidden data-wow-help-uploads data-max-bytes="${HELP_UPLOAD_MAX_BYTES}" data-max-files="${HELP_UPLOAD_MAX_FILES}">
  <div style="margin:16px 0 0;padding:14px 16px;border:1px solid var(--wow-line);border-radius:10px;background:var(--wow-surface)">
    <p style="margin:0 0 8px;font:300 14px/1.4 Outfit,sans-serif;color:var(--wow-ink)">Images and documents</p>
    <p style="margin:0 0 10px;font:300 13px/1.4 Outfit,sans-serif;color:var(--wow-muted)">Upload PNG, JPEG, GIF, WebP, PDF or Office files up to ${maxMb} MB. Images are inserted into the article. Documents are added as links. Files stay on the media server; only the URL is saved with the article.</p>
    <label style="display:inline-flex;align-items:center;gap:8px;font:300 13px/1.2 Outfit,sans-serif;cursor:pointer">
      <input type="file" multiple accept="${accept}" data-wow-help-file-input />
    </label>
    <p data-wow-help-upload-status style="margin:8px 0 0;font:300 13px/1.4 Outfit,sans-serif;color:var(--wow-muted)"></p>
    <div data-wow-help-upload-progress hidden style="margin-top:8px;height:6px;border-radius:99px;background:var(--wow-soft);overflow:hidden">
      <div data-wow-help-upload-bar style="height:100%;width:0;background:#615cce"></div>
    </div>
    <div data-wow-help-upload-list style="display:grid;gap:8px;margin-top:12px"></div>
  </div>
</div>
<script src="/helpwell-upload-editor.js" defer></script>`
}
