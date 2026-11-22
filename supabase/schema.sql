-- TOEIC VIBE — cloud sync schema
-- Run this once in Supabase Dashboard → SQL Editor → New query → Run.

-- One row per user holding their whole learning progress as JSON.
create table if not exists public.user_progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

-- Newer Supabase projects don't grant table access to API roles by default.
-- Only signed-in users get access; RLS below still limits them to their own row.
revoke all on table public.user_progress from anon;
grant select, insert, update, delete on table public.user_progress to authenticated;

-- Row Level Security: every user can only see and change their own row.
alter table public.user_progress enable row level security;

drop policy if exists "Read own progress"   on public.user_progress;
drop policy if exists "Insert own progress" on public.user_progress;
drop policy if exists "Update own progress" on public.user_progress;
drop policy if exists "Delete own progress" on public.user_progress;

create policy "Read own progress"   on public.user_progress for select using (auth.uid() = user_id);
create policy "Insert own progress" on public.user_progress for insert with check (auth.uid() = user_id);
create policy "Update own progress" on public.user_progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Delete own progress" on public.user_progress for delete using (auth.uid() = user_id);

-- updated_at is always set by the server clock (used as the sync version).
create or replace function public.touch_user_progress_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = clock_timestamp();
  return new;
end;
$$;

drop trigger if exists user_progress_touch on public.user_progress;
create trigger user_progress_touch
  before insert or update on public.user_progress
  for each row execute function public.touch_user_progress_updated_at();

-- Lets a signed-in user permanently delete their own account (and, via the
-- foreign key cascade, their progress). Runs with elevated rights but only
-- ever touches the caller's own auth.uid().
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Not authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
