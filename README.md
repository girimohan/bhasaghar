# BhasaGhar

BhasaGhar helps diaspora families practise Nepali through short lessons, a Devanagari explorer, vocabulary flashcards, a practice quiz, and cultural readings. The alphabet explorer, vocabulary, culture readings, practice quiz and typing tutor are available without an account under `/learn`.

The typing tutor (`/learn/typing`, and `/student/typing` for signed-in students) teaches the keyboard row by row with a finger-coloured on-screen keyboard, then moves on to romanized Nepali words and short sentences with a word helper that shows the Devanagari and meaning. Stars are kept in the browser's local storage; nothing is written to Supabase.

## Release scope

- Students can complete 38 lessons from first letters through intermediate reading, interviewing, and writing. Supabase saves their completion, XP, streak, and first-lesson badge across devices. Flashcards, alphabet checkmarks, and practice quizzes are session activities. Pronunciation is available when the browser provides a Nepali voice.
- Parents can view XP and streaks for learners linked to them by the programme administrator.
- Teachers can create and list their own classrooms. Enrolment, assignments, grading, and teacher reports are future work.
- Administrators see account, learner, and classroom counts. Platform administration and family linking are currently operator tasks.

## Prepare Supabase

1. Create a Supabase project for staging. Enable email/password sign-in and email confirmation.
2. On a fresh database, apply the SQL files in `supabase/migrations` in filename order using the SQL Editor. The first migration creates the schema and the second seeds the curriculum. For an existing installation, back up the database, check its migration history, and apply only pending migrations. Keep signup disabled while applying migrations to an existing public installation.
3. Migration 003 restricts browser access and provisions account-specific profiles. Before using an existing database, review the accounts already assigned the admin role against the operator's approved list. Earlier versions accepted a role from signup metadata. Migration 004 adds the four starter lessons and their completion function. Migration 005 adds 12 everyday Nepali lessons. Migration 006 adds six follow-up lessons and the ordered learning path used by the student portal. Migration 007 adds eight original short stories with word help, comprehension questions, and retelling activities. Migration 008 adds the intermediate family-story unit and displays the proficiency level in the learning path. Apply pending migrations in order to publish the complete path.
4. Set the Auth Site URL to the deployed origin and allow the exact confirmation and recovery destinations, `https://<your-host>/login` and `https://<your-host>/reset-password`. Configure and test the email delivery service using a real external mailbox.
5. Copy the project URL and its public publishable or legacy anon key. These two values are the only application credentials.

For an existing, CLI-managed Supabase project, `npm run db:migrate` invokes the installed Supabase CLI against its linked project. Confirm the target and use `supabase db push --dry-run` before applying pending changes. The test fixture belongs only in disposable databases.

## Build and deploy

Use Node.js 22.x. Copy `.env.local.example` to `.env.local` for local work and fill in both variables.

```sh
npm ci
npm run lint
npm run build
npm start
```

For Vercel, import the source into a Next.js project with this directory as its root. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` separately for Preview and Production. Use the staging database for previews. Set Node.js to 22.x, install with `npm ci`, and build with `npm run build`. Rebuild after changing either public value. No service-role key is required.

## Verify the hosted release

- Open `/api/health`. Expect HTTP 200 and `{"status":"ready"}` when the public key can read the seeded alphabet. HTTP 503 indicates the dependency is unavailable. This check covers the alphabet read only.
- Create a student, confirm the email, sign in, and complete one lesson twice. Refresh and sign in on a second device. Confirm one completion, one XP award, and one first-lesson badge.
- Request a password reset and follow the email link on the deployed domain. Sign in with the new password.
- Create two test families. After verifying the relationship, an operator can add the parent and student profile UUIDs to `family_links` using Supabase Table Editor. Check that each parent sees only their linked learner. Confirm each teacher sees only their own classrooms.
- Verify that a signed-out visit to a portal returns to sign-in. Test role changes, sign-out, navigation, and the alphabet explorer on a phone.
- Before inviting families, publish the programme operator's privacy notice and contact details, and establish who handles family-link requests and account deletion.

## Automated checks

The GitHub Actions workflow installs locked dependencies, builds the application, and checks all migrations against a disposable PostgreSQL instance. The SQL assertions in `supabase/tests/release.sql` cover retry-safe lesson awards, badge creation, classroom ownership, family visibility, and database privileges. The fixture supplies the small subset of Supabase Auth needed by those SQL tests. Hosted email and browser authentication require the staging checks above.

## Consolidation and deployment safety

This root app supersedes the older BhasaGhar marketing scaffold and the nested Nepali Siksha app. The original implementation remains recoverable from Git history (`15c9de6`) and the curriculum branch (`80264e0`). The legacy BhasaGhar and Nepali Siksha schemas are incompatible; do not point this app at the legacy production database or run reset scripts. Create a fresh staging Supabase project, apply the migrations in order, and test registration, role access, lesson completion and linked family visibility. Transfer existing users and data only with a reviewed migration and backup. Existing production deployment must remain unchanged until migration readiness is confirmed. Teacher assignment and enrolment features from the older Desktop prototype remain future work; its insecure signup route must not be copied. Payments are not enabled.