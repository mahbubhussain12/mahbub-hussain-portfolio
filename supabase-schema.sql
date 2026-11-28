-- Run this in Supabase SQL Editor after creating your project.
-- Create an admin user manually in Supabase Authentication > Users.
create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  media_url text not null,
  media_type text not null default 'image' check (media_type in ('image','video')),
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.portfolio_items enable row level security;

-- Public visitors can read only published work.
drop policy if exists "Public can read published portfolio" on public.portfolio_items;
create policy "Public can read published portfolio"
on public.portfolio_items for select
using (published = true);

-- Only authenticated users can manage portfolio rows.
drop policy if exists "Authenticated admins can insert portfolio" on public.portfolio_items;
create policy "Authenticated admins can insert portfolio"
on public.portfolio_items for insert to authenticated
with check (true);

drop policy if exists "Authenticated admins can update portfolio" on public.portfolio_items;
create policy "Authenticated admins can update portfolio"
on public.portfolio_items for update to authenticated
using (true) with check (true);

drop policy if exists "Authenticated admins can delete portfolio" on public.portfolio_items;
create policy "Authenticated admins can delete portfolio"
on public.portfolio_items for delete to authenticated
using (true);

create table if not exists public.site_visits (
  id bigint generated always as identity primary key,
  visited_at timestamptz not null default now(),
  visitor_hash text
);
alter table public.site_visits enable row level security;
-- Do not expose direct public writes to this table. Use a server-side function/edge function
-- with rate limiting before enabling a production global visitor counter.
