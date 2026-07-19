-- =========================================================
-- RacikIn — Skema Database Supabase (PostgreSQL)
-- Jalankan di: Supabase Dashboard > SQL Editor > New query
-- =========================================================

-- 1. Tabel profil pengguna (melengkapi auth.users bawaan Supabase)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  created_at timestamptz default now()
);

-- 2. Tabel resep
create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  category text not null check (category in ('sarapan','makan_siang','makan_malam','cemilan')),
  photo_url text,
  duration_minutes int,
  portions int,
  difficulty text check (difficulty in ('Mudah','Sedang','Sulit')),
  ingredients text[] not null default '{}',
  seasonings text[] default '{}',
  steps text[] not null default '{}',
  rating numeric(2,1) default 0,
  created_at timestamptz default now()
);

-- 3. Tabel favorit ("Suka") — relasi many-to-many user <-> recipe
create table if not exists public.favorites (
  user_id uuid references auth.users on delete cascade not null,
  recipe_id uuid references public.recipes on delete cascade not null,
  created_at timestamptz default now(),
  primary key (user_id, recipe_id)
);

-- 4. Tabel notifikasi sederhana
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- =========================================================
-- Row Level Security
-- =========================================================
alter table public.profiles enable row level security;
alter table public.recipes enable row level security;
alter table public.favorites enable row level security;
alter table public.notifications enable row level security;

-- Profiles: user hanya bisa lihat & edit profil sendiri
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);

-- Recipes: semua user login bisa melihat semua resep (untuk fitur "Beranda")
create policy "recipes_select_all" on public.recipes for select using (auth.role() = 'authenticated');
create policy "recipes_insert_own" on public.recipes for insert with check (auth.uid() = user_id);
create policy "recipes_update_own" on public.recipes for update using (auth.uid() = user_id);
create policy "recipes_delete_own" on public.recipes for delete using (auth.uid() = user_id);

-- Favorites: user hanya kelola favorit miliknya sendiri
create policy "favorites_select_own" on public.favorites for select using (auth.uid() = user_id);
create policy "favorites_insert_own" on public.favorites for insert with check (auth.uid() = user_id);
create policy "favorites_delete_own" on public.favorites for delete using (auth.uid() = user_id);

-- Notifications: user hanya lihat notifikasi miliknya
create policy "notifications_select_own" on public.notifications for select using (auth.uid() = user_id);
create policy "notifications_update_own" on public.notifications for update using (auth.uid() = user_id);

-- =========================================================
-- Trigger: otomatis buat baris profiles saat user baru daftar
-- =========================================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- =========================================================
-- Storage bucket untuk foto resep
-- Jalankan terpisah, atau buat via Dashboard > Storage > New bucket "recipe-photos" (public)
-- =========================================================
insert into storage.buckets (id, name, public)
values ('recipe-photos', 'recipe-photos', true)
on conflict (id) do nothing;

create policy "recipe_photos_public_read" on storage.objects
  for select using (bucket_id = 'recipe-photos');

create policy "recipe_photos_auth_upload" on storage.objects
  for insert with check (bucket_id = 'recipe-photos' and auth.role() = 'authenticated');
