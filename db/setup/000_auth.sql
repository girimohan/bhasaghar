-- Run once on an empty Postgres database (Neon or local) before db/migrations.
-- Supabase used to provide this schema. BhasaGhar now owns it: the app keeps
-- accounts and sessions here and runs each signed-in query with
-- request.jwt.claim.sub set, so the row-level security policies in the
-- migrations keep working unchanged.
create schema if not exists auth;

do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated nologin; end if;
end $$;
-- The app connects as the database owner and switches to these roles per request.
grant anon, authenticated to current_user;

create table if not exists auth.users (
  id                  uuid primary key default gen_random_uuid(),
  email               text,
  encrypted_password  text,
  raw_user_meta_data  jsonb not null default '{}'::jsonb,
  email_confirmed_at  timestamptz,
  last_sign_in_at     timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create unique index if not exists users_email_lower on auth.users (lower(email));

create table if not exists auth.sessions (
  token_hash  text primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  expires_at  timestamptz not null
);
create index if not exists sessions_user on auth.sessions (user_id);

create or replace function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;

revoke all on auth.users, auth.sessions from public, anon, authenticated;
grant usage on schema auth to anon, authenticated;
