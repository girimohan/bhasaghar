# BhasaGhar

BhasaGhar helps diaspora families practise Nepali through short lessons, a Devanagari explorer, vocabulary flashcards, a practice quiz, and cultural readings. The alphabet explorer, vocabulary, culture readings, practice quiz and typing tutor are available without an account under `/learn`.

The typing tutor (`/learn/typing`, and `/student/typing` for signed-in students) teaches the keyboard row by row with a finger-coloured on-screen keyboard, then moves on to romanized Nepali words and short sentences with a word helper that shows the Devanagari and meaning. Stars are kept in the browser's local storage; nothing is written to the database.

## Release scope

- Students can complete 38 lessons from first letters through intermediate reading, interviewing, and writing. The database saves their completion, XP, streak, and first-lesson badge across devices. Flashcards, alphabet checkmarks, and practice quizzes are session activities. Pronunciation is available when the browser provides a Nepali voice.
- Parents can view XP and streaks for learners linked to them by the programme administrator.
- Teachers can create and list their own classrooms. Enrolment, assignments, grading, and teacher reports are future work.
- Administrators see account, learner, and classroom counts. Platform administration and family linking are currently operator tasks.

## Prepare the database

BhasaGhar runs on any PostgreSQL 16 database. Production uses a free Neon database connected through Vercel's Neon integration, which sets `DATABASE_URL`.

1. `db/setup/000_auth.sql` creates the `auth` schema the app owns: accounts (`auth.users`, bcrypt password hashes), sessions (`auth.sessions`), the `anon` and `authenticated` roles and `auth.uid()`. The server runs every signed-in query as `authenticated` with `auth.uid()` set to the account, so the row-level security policies in the migrations still apply.
2. The files in `db/migrations` create the schema and seed the curriculum, in filename order. Migration 003 restricts access and provisions account-specific profiles. Migration 004 adds the four starter lessons and their completion function. Migration 005 adds 12 everyday Nepali lessons. Migration 006 adds six follow-up lessons and the ordered learning path. Migration 007 adds eight original short stories. Migration 008 adds the intermediate family-story unit.
3. `DATABASE_URL=... npm run db:migrate` applies whatever is pending, once each, over Neon's HTTPS driver, and records them in `public.schema_migrations`. `npm run build` runs it first whenever `DATABASE_URL` is set, so on Vercel merging a new migration applies it.

Sign-up creates the account and signs it in right away; there is no email confirmation. Signed-in users can change their password at `/reset-password`.

`db/setup/001_password_reset.sql` adds password reset by email. `/forgot-password` emails a link to `/set-password` that works once and expires in 30 minutes; only a SHA-256 hash of its token is stored. The form gives the same answer whether or not an account exists and sends the email after responding. It allows 3 requests an hour per email and 10 per network. Using a link sets the new password and signs the account out everywhere.

Email goes through Brevo when `BREVO_API_KEY` and `EMAIL_FROM` (a sender address verified in Brevo) are set, or through Resend when `RESEND_API_KEY` is set. Brevo's free plan sends 300 emails a day to anyone without a domain of your own; Resend's free plan without a verified domain only delivers to the Resend account owner. Brevo disables a key after 90 days unused, so a weekly Vercel Cron job (`vercel.json`) calls `/api/cron/email-keepalive`, which needs `CRON_SECRET` set. If email is not set up or does not arrive, anyone with the database URL can make a link: `DATABASE_URL=... npm run reset-link -- person@example.com`.

## Build and deploy

Use Node.js 22.x. Copy `.env.local.example` to `.env.local` for local work and set `DATABASE_URL`. The app uses Neon's HTTPS driver, so local work needs a Neon database (a free branch works).

```sh
npm ci
npm run lint
npm run build
npm start
```

For Vercel, import the source into a Next.js project with this directory as its root. Connect a Neon database from the project's Storage tab so `DATABASE_URL` is set; it stays on the server and is never sent to the browser. Set Node.js to 22.x, install with `npm ci`, and build with `npm run build`.

## Verify the hosted release

- Open `/api/health`. Expect HTTP 200 and `{"status":"ready"}` when a signed-out visitor can read the seeded alphabet. HTTP 503 indicates the dependency is unavailable. This check covers the alphabet read only.
- Create a student, sign in, and complete one lesson twice. Refresh and sign in on a second device. Confirm one completion, one XP award, and one first-lesson badge.
- Change a password at `/reset-password`, sign out and sign in with the new password.
- Ask for a reset at `/forgot-password`, open the emailed link, set a new password and sign in with it. Open the link again and expect it to be refused.
- Create two test families. After verifying the relationship, an operator can add the parent and student profile UUIDs to `family_links` with SQL in the Neon console. Check that each parent sees only their linked learner. Confirm each teacher sees only their own classrooms.
- Verify that a signed-out visit to a portal returns to sign-in. Test role changes, sign-out, navigation, and the alphabet explorer on a phone.
- Before inviting families, publish the programme operator's privacy notice and contact details, and establish who handles family-link requests and account deletion.

## Automated checks

The GitHub Actions workflow installs locked dependencies, builds the application, and checks all migrations against a disposable PostgreSQL instance. The SQL assertions in `db/tests/release.sql` cover retry-safe lesson awards, badge creation, classroom ownership, family visibility, and database privileges. The tests run on top of `db/setup/000_auth.sql`, the same auth schema production uses.

## Consolidation and deployment safety

This root app supersedes the older BhasaGhar marketing scaffold and the nested Nepali Siksha app. The original implementation remains recoverable from Git history (`15c9de6`) and the curriculum branch (`80264e0`). The legacy BhasaGhar and Nepali Siksha schemas are incompatible; do not point this app at the legacy production database or run reset scripts. Create a fresh staging database, apply the migrations in order, and test registration, role access, lesson completion and linked family visibility. Transfer existing users and data only with a reviewed migration and backup. Existing production deployment must remain unchanged until migration readiness is confirmed. Teacher assignment and enrolment features from the older Desktop prototype remain future work; its insecure signup route must not be copied. Payments are not enabled.