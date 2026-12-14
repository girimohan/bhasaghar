# Google sign-in setup

The login and registration pages offer Google only when all three server environment variables are configured. Standard email/password remains available, regardless of setup.

1. Open Google Cloud Console → Google Auth Platform. Choose or create a BhasaGhar project.
2. Configure Branding with app name BhasaGhar, a support email, homepage `https://www.bhasaghar.com`, privacy policy `https://www.bhasaghar.com/privacy`, and the authorized domain `bhasaghar.com`.
3. Configure the external audience and the minimum OpenID, email, profile scopes. Follow Google's consent/verification requirements before making the app available. Add a test user while testing; do not assume every child's managed Google account is eligible.
4. In Clients, create an OAuth client ID of type Web application. Set Authorized redirect URI to exactly `https://www.bhasaghar.com/api/auth/google/callback`. For local testing, add `http://localhost:3000/api/auth/google/callback` only if needed. The server flow does not need client-side Google credentials.
5. In Vercel → BhasaGhar → Settings → Environment Variables, create these **server-only** values for Production:
   - `GOOGLE_OAUTH_CLIENT_ID`: OAuth client ID.
   - `GOOGLE_OAUTH_CLIENT_SECRET`: OAuth client secret. Never expose it in browser code, commits, screenshots or chat.
   - `GOOGLE_OAUTH_REDIRECT_URI`: `https://www.bhasaghar.com/api/auth/google/callback`.
6. Redeploy after setting environment variables. The current canonical production host is `www.bhasaghar.com`. Do not use the redirecting apex hostname for OAuth, because the host-only OAuth cookie must be set on the canonical host. Ensure the canonical domain serves the site over HTTPS and the Google consent screen is configured for the intended audience.
If the sign-in form reports that the sign-in address does not match the website, compare the Production `GOOGLE_OAUTH_REDIRECT_URI` in Vercel and the authorized callback in Google Cloud with the canonical **www** address above. Update the values directly in their respective consoles and redeploy. The start route now fails safely on the original site rather than redirecting to a differently configured site.

7. Test a new non-production email with Google signup for each supported role, sign out, sign in with Google, check dashboard/progress, cancel a Google prompt, and confirm an existing email/password account cannot be silently linked or changed. Test normal email/password login too.

Security notes: server creates a random state, nonce and PKCE verifier, binds the state to an HttpOnly SameSite=Lax cookie, and consumes each attempt atomically. The ID token signature, issuer, audience, freshness, nonce, subject and verified email are validated; we persist only Google's subject and the name/email needed for the account. The selected self-service role is stored server-side. Existing accounts are not automatically linked by email. Google-only accounts may use password-reset email to set a local password only after proving control of their email.

`npm run test:google-auth` checks signed-token verification and state/role validation. Repository Release checks validate SQL migrations and existing account access.

Official Google guidance: https://developers.google.com/identity/openid-connect/openid-connect and https://developers.google.com/identity/protocols/oauth2/web-server.
