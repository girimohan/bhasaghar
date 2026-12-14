import 'server-only'

type Message = {
  to: string; subject: string; text: string; html: string
  /** Where replies go, such as the visitor who sent a contact message. */
  replyTo?: { email: string; name?: string }
}

const NAME = 'BhasaGhar'

/**
 * Sends one email through whichever service is configured:
 * BREVO_API_KEY (with EMAIL_FROM, a sender verified in Brevo) or RESEND_API_KEY
 * (EMAIL_FROM defaults to Resend's test sender, which only reaches the Resend account owner).
 * Returns false when no service is configured or the service refused the message.
 */
export async function sendEmail(message: Message): Promise<boolean> {
  const from = process.env.EMAIL_FROM?.trim()
  let response: Response
  if (process.env.BREVO_API_KEY) {
    if (!from) { console.error('[email] Set EMAIL_FROM to the sender address verified in Brevo.'); return false }
    response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: NAME, email: from },
        to: [{ email: message.to }],
        subject: message.subject,
        textContent: message.text,
        htmlContent: message.html,
        ...(message.replyTo ? { replyTo: message.replyTo } : {}),
      }),
    })
  } else if (process.env.RESEND_API_KEY) {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: `${NAME} <${from || 'onboarding@resend.dev'}>`,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        html: message.html,
        ...(message.replyTo ? { reply_to: message.replyTo.email } : {}),
      }),
    })
  } else {
    console.error('[email] No email service configured: set BREVO_API_KEY or RESEND_API_KEY.')
    return false
  }
  if (!response.ok) {
    // The body names the problem (unverified sender, bad key, quota). It never contains the message itself.
    console.error(`[email] Send failed with HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`)
    return false
  }
  return true
}
