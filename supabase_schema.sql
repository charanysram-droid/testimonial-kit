-- 1. Create Tables
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  paid boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists spaces (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null, -- Linked directly to Auth
  name text not null,
  logo_url text,
  slug text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists testimonials (
  id uuid default gen_random_uuid() primary key,
  space_id uuid references spaces(id) on delete cascade not null,
  name text not null,
  role text,
  company text,
  text text not null,
  video_url text,
  approved boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Grant table permissions to API roles
grant all on profiles to postgres, anon, authenticated, service_role;
grant all on spaces to postgres, anon, authenticated, service_role;
grant all on testimonials to postgres, anon, authenticated, service_role;

-- 3. Disable RLS for development
alter table profiles disable row level security;
alter table spaces disable row level security;
alter table testimonials disable row level security;

-- 4. Auto-create profile trigger (Optional but helpful)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, paid)
  values (new.id, new.email, false)
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
