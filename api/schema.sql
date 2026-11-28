-- Portable PostgreSQL schema for Guest Book entries.
-- Runs cleanly on both Supabase PostgreSQL and Azure Database for PostgreSQL Flexible Server.

CREATE TABLE IF NOT EXISTS public.guestbook_entries (
  id TEXT PRIMARY KEY,
  name VARCHAR(40) NOT NULL,
  handle VARCHAR(60) NOT NULL,
  node VARCHAR(20) NOT NULL DEFAULT 'GLOBAL-WEB',
  sha VARCHAR(12) NOT NULL,
  avatar_variant VARCHAR(24) NOT NULL DEFAULT 'primary',
  message VARCHAR(500) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guestbook_created_at
  ON public.guestbook_entries (created_at DESC);
