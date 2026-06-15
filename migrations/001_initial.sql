-- SPAPI Audit — Supabase schema migration
-- Run this in your Supabase project's SQL editor before launching.

-- ============================================================
-- leads table
-- ============================================================
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  company text,
  role text,
  email text not null,
  website text,
  current_situation text,
  message text,
  source_page text,
  lead_type text not null check (lead_type in ('contact','consultation','checklist')),
  status text not null default 'new' check (status in ('new','contacted','qualified','closed')),
  notes text,
  created_at timestamptz not null default now()
);

-- ============================================================
-- articles table
-- ============================================================
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  body text not null,
  category text,
  meta_title text,
  meta_description text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table leads enable row level security;
alter table articles enable row level security;

-- Anon: no access to leads (all lead writes go server-side via service role)
create policy "No anon access to leads"
  on leads for all
  to anon
  using (false);

-- Service role: full access to leads (bypasses RLS by default, but explicit for clarity)
-- (Service role bypasses RLS automatically in Supabase; no policy needed)

-- Anon: read-only on published articles
create policy "Anon can read published articles"
  on articles for select
  to anon
  using (status = 'published');

-- Anon: no insert/update/delete on articles
create policy "Anon cannot modify articles"
  on articles for insert
  to anon
  with check (false);

-- ============================================================
-- updated_at trigger for articles
-- ============================================================
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger articles_updated_at
  before update on articles
  for each row execute procedure set_updated_at();
