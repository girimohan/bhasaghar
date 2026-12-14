-- Google identities are bound to Google's stable subject, not the email address.
-- Existing password accounts retain their credentials and are not linked automatically.
alter table auth.users add column if not exists google_sub text;
create unique index if not exists users_google_sub_unique on auth.users (google_sub) where google_sub is not null;

-- Each browser-bound authorization attempt is single-use and expires after ten minutes.
create table if not exists auth.google_oauth_requests (
  state_hash text primary key,
  nonce text not null,
  code_verifier text not null,
  mode text not null check (mode in ('login', 'register')),
  role text not null check (role in ('student', 'parent', 'teacher')),
  expires_at timestamptz not null
);
revoke all on auth.google_oauth_requests from public, anon, authenticated;
