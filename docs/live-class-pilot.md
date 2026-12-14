# BhasaGhar live-class pilot

The `/classes` page advertises a 25-minute free introductory session followed by an optional €30 four-lesson package (45 minutes each, weekly, up to 5 children, ages 6–9). The January 2027 pilot dates are proposals; parent requests do not reserve seats.

## Setup and acceptance checks

- The existing Neon database and `auth.rate_limits` table are required for abuse protection, and the site's existing Brevo/Resend email sender must be configured.
- Set `CONTACT_EMAIL` to an inbox controlled by the BhasaGhar operator (otherwise it uses `EMAIL_FROM`). An application goes only to that inbox under the subject "BhasaGhar live class trial: [parent name]". The parent's email is the reply-to address. The form does not create child accounts or collect child names/dates of birth.
- Run `npm run test:live-classes`, `npm run lint`, `npm run build`.
- On the Vercel preview, open the homepage on desktop and a phone and select Live Nepali classes. Verify the form layout and required fields.
- With authorization to use the inbox and test environment, submit a synthetic parent request and verify receipt, the age/level/time-zone data, reply-to, and the success message. Check the real form with invalid data and blocked provider: it must not indicate a successful delivery.
- Keep existing learning tools free. Before selling lessons, verify commercial hosting terms, education/VAT/consumer requirements, privacy information (including operator/contact and retention), cancellation/refund policy, and checkout configuration.
- Reply to interested parents manually; confirm class times and availability before sending a private Meet link. Use a Stripe Payment Link only after the parent opts into the paid course; do not activate or collect payment from the trial form. Do not record classes.

No new service, Stripe credentials, or database migration is needed for this pilot. A verified email delivery is necessary before promoting the registration page.
