-- Lokanta Sofra menu: storage for admin changes (ADR-025).
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Safe to run again.

-- 1. Who may edit the menu. Add a row per admin after creating their user
--    (Authentication → Users → Add user), e.g.:
--    insert into public.admins (user_id) select id from auth.users where email = 'owner@example.com';
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
-- No policies: nobody can read or change this list through the API.

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 2. The menu changes: one row per branch holding all edits as JSON.
create table if not exists public.menu_edits (
  id text primary key,
  data jsonb not null default '{"items":{},"added":[],"updatedAt":null}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id)
);
insert into public.menu_edits (id) values ('demo') on conflict (id) do nothing;

alter table public.menu_edits enable row level security;

drop policy if exists "guests read the menu changes" on public.menu_edits;
create policy "guests read the menu changes" on public.menu_edits
  for select to anon, authenticated using (true);

drop policy if exists "admins change the menu" on public.menu_edits;
create policy "admins change the menu" on public.menu_edits
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- No insert or delete policies: the single row above is all there is.

create or replace function public.stamp_menu_edits() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;
drop trigger if exists stamp_menu_edits on public.menu_edits;
create trigger stamp_menu_edits before update on public.menu_edits
  for each row execute function public.stamp_menu_edits();

-- 3. Dish photos: public to read, only admins upload. 2 MB, WebP/JPEG only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('menu-photos', 'menu-photos', true, 2097152, array['image/webp', 'image/jpeg'])
on conflict (id) do update
  set public = true, file_size_limit = 2097152, allowed_mime_types = array['image/webp', 'image/jpeg'];

drop policy if exists "admins upload menu photos" on storage.objects;
create policy "admins upload menu photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'menu-photos' and public.is_admin());

drop policy if exists "admins delete menu photos" on storage.objects;
create policy "admins delete menu photos" on storage.objects
  for delete to authenticated using (bucket_id = 'menu-photos' and public.is_admin());
