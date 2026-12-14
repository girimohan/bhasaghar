import 'server-only'
import { sendEmail } from './email'
import { digest, withinLimit } from './rateLimit'

const PER_IP_PER_HOUR = 5
const SITE_PER_DAY = 100 // keeps a flood well under the email service's free daily quota
const MIN_FILL_MS = 3000 // people take longer than this to write a message; simple bots do not

export const LIMITS = { name: 100, email: 254, message: 4000 } as const

export type ContactInput = { name: string; email: string; message: string; website: string; startedAt: number }
export type ContactOutcome = 'sent' | 'invalid' | 'limited' | 'failed' | 'unconfigured'

/** The owner's inbox: CONTACT_EMAIL when set, otherwise the address the site already sends from. Never shown on the page. */
function ownerAddress(): string | undefined {
  return process.env.CONTACT_EMAIL?.trim() || process.env.EMAIL_FROM?.trim() || undefined
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** Removes line breaks and control characters from a one-line field (they could bend an email header). */
const oneLine = (value: string) => value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim()

export async function deliverContactMessage(input: ContactInput, ip: string, kind: 'contact' | 'trial' = 'contact'): Promise<ContactOutcome> {
  // Bots fill the hidden "website" field or submit instantly. Tell them it worked and send nothing.
  if (input.website.trim() || !Number.isFinite(input.startedAt) || Date.now() - input.startedAt < MIN_FILL_MS) return 'sent'

  const name = oneLine(input.name).slice(0, LIMITS.name)
  const email = oneLine(input.email).toLowerCase()
  const message = input.message.replace(/\r\n/g, '\n').trim()
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > LIMITS.email) return 'invalid'
  if (message.length < 10 || message.length > LIMITS.message) return 'invalid'

  const to = ownerAddress()
  if (!to) { console.error('[contact] Set CONTACT_EMAIL or EMAIL_FROM to receive contact messages.'); return 'unconfigured' }

  if (!(await withinLimit('contact-ip:' + digest(ip), PER_IP_PER_HOUR))) return 'limited'
  if (!(await withinLimit('contact-site', SITE_PER_DAY, 24 * 60))) return 'limited'

  const label = kind === 'trial' ? 'live class trial' : 'contact'
  const heading = kind === 'trial' ? 'New parent interest request for a BhasaGhar live class.' : 'New message from the BhasaGhar contact form.'
  const sent = await sendEmail({
    to,
    replyTo: { email, name },
    subject: `BhasaGhar ${label}: ${name}`.slice(0, 150),
    text: `${heading}\n\nName: ${name}\nEmail: ${email}\n\n${message}\n\nReply to this email to answer ${name}.`,
    html: `<p>${heading}</p>
<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>
<p style="color:#6F6458">Reply to this email to answer ${escapeHtml(name)}.</p>`,
  })
  return sent ? 'sent' : 'failed'
}
