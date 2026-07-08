-- TransferHub initial schema
-- Reference data (clubs, players, transfers) plus user-owned tables
-- (profiles, watchlist_items) secured with Row Level Security.

create extension if not exists "uuid-ossp";

-- ---------------------------------------------------------------------------
-- Reference data
-- ---------------------------------------------------------------------------
create table if not exists public.clubs (
  id            text primary key,
  name          text not null,
  short_name    text not null,
  country       text not null,
  league        text not null,
  city          text not null,
  stadium       text not null,
  founded       int  not null,
  crest_color   text not null,
  squad_size    int  not null default 0,
  market_value  bigint not null default 0
);

create table if not exists public.players (
  id             text primary key,
  name           text not null,
  age            int  not null,
  nationality    text not null,
  position       text not null,
  club_id        text references public.clubs (id) on delete set null,
  market_value   bigint not null default 0,
  contract_until date,
  shirt_number   int,
  height         int,
  preferred_foot text,
  appearances    int not null default 0,
  goals          int not null default 0,
  assists        int not null default 0,
  minutes        int not null default 0,
  rating         numeric(3, 1) not null default 0
);

create table if not exists public.transfers (
  id          text primary key,
  player_id   text references public.players (id) on delete cascade,
  from_club_id text references public.clubs (id) on delete set null,
  to_club_id  text references public.clubs (id) on delete cascade,
  fee         bigint,
  type        text not null,
  status      text not null,
  date        date not null,
  window      text not null
);

create index if not exists players_club_id_idx on public.players (club_id);
create index if not exists transfers_date_idx on public.transfers (date desc);
create index if not exists transfers_to_club_idx on public.transfers (to_club_id);

-- Reference data is world-readable.
alter table public.clubs enable row level security;
alter table public.players enable row level security;
alter table public.transfers enable row level security;

create policy "Clubs are viewable by everyone"
  on public.clubs for select using (true);
create policy "Players are viewable by everyone"
  on public.players for select using (true);
create policy "Transfers are viewable by everyone"
  on public.transfers for select using (true);

-- ---------------------------------------------------------------------------
-- User-owned data
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id                uuid primary key references auth.users (id) on delete cascade,
  email             text not null,
  full_name         text,
  favourite_club_id text references public.clubs (id) on delete set null,
  bio               text,
  avatar_url        text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create table if not exists public.watchlist_items (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  player_id  text not null references public.players (id) on delete cascade,
  note       text,
  created_at timestamptz not null default now(),
  unique (user_id, player_id)
);

create index if not exists watchlist_user_idx on public.watchlist_items (user_id);

alter table public.profiles enable row level security;
alter table public.watchlist_items enable row level security;

create policy "Profiles are viewable by owner"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Watchlist is viewable by owner"
  on public.watchlist_items for select using (auth.uid() = user_id);
create policy "Users can manage their own watchlist"
  on public.watchlist_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Auto-create a profile row when a new auth user signs up.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
