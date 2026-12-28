import { defaultLocale, type Locale } from '@/i18n/config'
import type { SupportPortalCopy } from '@/i18n/types'

type SupportErrors = SupportPortalCopy['errors']

/** Messages the Support APIs answer with, in English, and their translation in `supportPortal.errors`. */
const SERVER_MESSAGES: Record<string, keyof SupportErrors> = {
  'Could not load tickets.': 'loadTickets',
  'Could not send verification code.': 'sendCode',
  'Invalid verification code.': 'invalidCode',
  'Could not open ticket.': 'openTicket',
  'Could not send reply.': 'sendReply',
  'Upload failed.': 'uploadFailed',
  'Network error while uploading.': 'networkUpload',
  'Enter a valid email address.': 'invalidEmail',
  'Too many verification requests. Please try again later.': 'tooManyRequests',
  'Please wait before requesting another code.': 'waitForCode',
  'Enter the 6-digit verification code.': 'enterCode',
  'Invalid or expired verification code.': 'expiredCode',
  'Too many attempts. Request a new code.': 'tooManyAttempts',
  'Sign in required.': 'signIn',
  'Enter a subject (at least 3 characters).': 'enterSubject',
  'Enter a message describing how we can help.': 'enterMessage',
  'Could not create ticket.': 'createTicket',
  'Ticket not found.': 'ticketNotFound',
  'Could not load ticket.': 'loadTicket',
  'Enter a reply message.': 'enterReply',
  'Message not found.': 'messageNotFound',
  'Choose a file to upload.': 'chooseFile',
  'That file is over 4 MB. Use a smaller file.': 'fileOver',
  'SVG files are not allowed. Save the image as PNG and upload that.': 'svg',
  'HTML and script files are not allowed.': 'html',
  'Upload a Word or Excel document with a .doc or .xls extension.': 'office',
  'Upload a PNG, JPEG, GIF, WebP, PDF, TXT, CSV, DOC, DOCX, XLS or XLSX file.': 'fileType',
  'Attachments are disabled until private storage is available.': 'storageOff',
  'The file could not be stored.': 'notStored',
  'The private file store could not be reached. Try again.': 'storeUnreachable',
  'This ticket already has too many attachments.': 'tooManyFiles',
  'You can only attach files to your own messages.': 'ownMessages',
}

/** An API error in the visitor's language. An unknown message is only shown in English. */
export function supportErrorText(
  message: string | undefined,
  fallback: keyof SupportErrors,
  errors: SupportErrors,
  locale: Locale,
): string {
  const key = message ? SERVER_MESSAGES[message] : undefined
  if (key) return errors[key]
  return message && locale === defaultLocale ? message : errors[fallback]
}
