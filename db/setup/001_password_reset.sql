-- Password reset by email. Tokens are stored only as SHA-256 hashes, expire,
-- and are marked used on first use. rate_limits records recent requests so
-- the reset form cannot be used to flood an inbox or probe for accounts.
create table if not exists auth.password_resets (
  token_hash  text primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  created_at  timestamptz not null default now(),
  expires_at  timestamptz not null,
  used_at     timestamptz
);
create index if not exists password_resets_user on auth.password_resets (user_id);

create table if not exists auth.rate_limits (
  bucket  text not null,
  hit_at  timestamptz not null default now()
);
create index if not exists rate_limits_bucket on auth.rate_limits (bucket, hit_at);

revoke all on auth.password_resets, auth.rate_limits from public, anon, authenticated;
