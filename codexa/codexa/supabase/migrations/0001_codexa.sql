-- CODEXA database. Every table has Row Level Security: a student reaches only their own rows.
-- Section A is used by the app today. Section B is the structure for the AI tutor, billing and
-- admin releases: students can read their own rows there, and only the server can write.

------------------------------------------------------------------ helpers
create table public.user_roles (
  user_id uuid primary key references auth.users on delete cascade,
  role text not null default 'student' check (role in ('student', 'admin'))
);
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.user_roles where user_id = (select auth.uid()) and role = 'admin') $$;

------------------------------------------------------------------ A. learning
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now()
);

create table public.courses (
  slug text primary key,
  title text not null,
  summary text not null,
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  position int not null,
  published boolean not null default true
);
create table public.course_modules (
  course_slug text not null references public.courses on delete cascade,
  position int not null,
  title text not null,
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  primary key (course_slug, position)
);
create table public.lessons (
  course_slug text not null,
  slug text not null,
  module_position int not null,
  position int not null,
  title text not null,
  minutes int not null check (minutes > 0),
  content jsonb not null,
  primary key (course_slug, slug),
  foreign key (course_slug, module_position) references public.course_modules on delete cascade
);
create table public.enrollments (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  course_slug text not null references public.courses on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, course_slug)
);
create table public.lesson_progress (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  course_slug text not null,
  lesson_slug text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, course_slug, lesson_slug),
  foreign key (course_slug, lesson_slug) references public.lessons on delete cascade
);

create table public.challenges (
  slug text primary key,
  title text not null,
  level text not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  points int not null check (points > 0),
  prompt text not null,
  position int not null
);
create table public.challenge_test_cases (
  challenge_slug text not null references public.challenges on delete cascade,
  position int not null,
  args jsonb not null,
  expected jsonb not null,
  is_sample boolean not null default false,
  primary key (challenge_slug, position)
);
create table public.challenge_submissions (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  challenge_slug text not null references public.challenges on delete cascade,
  language text not null check (language in ('python', 'javascript')),
  code text not null check (char_length(code) <= 20000),
  passed boolean not null,
  -- Results from the student's own browser can be faked. A leaderboard must count 'server' rows only.
  graded_by text not null default 'browser' check (graded_by in ('browser', 'server')),
  created_at timestamptz not null default now()
);
create index on public.challenge_submissions (user_id, challenge_slug);

create table public.snippets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  language text not null check (language in ('python', 'javascript', 'html', 'css')),
  code text not null check (char_length(code) <= 50000),
  updated_at timestamptz not null default now()
);
create index on public.snippets (user_id, updated_at desc);

create table public.achievements (
  user_id uuid not null references auth.users on delete cascade,
  code text not null,
  earned_at timestamptz not null default now(),
  primary key (user_id, code)
);

------------------------------------------------------------------ B. AI tutor, billing, admin
create table public.subscription_plans (
  code text primary key,
  name text not null,
  monthly_credits int,                         -- null means not counted
  price_cents int check (price_cents >= 0),    -- null until a price is decided
  currency char(3) not null default 'LKR',
  active boolean not null default false
);
insert into public.subscription_plans (code, name, monthly_credits, price_cents, active) values
  ('free', 'Free', 0, 0, true), ('standard', 'Standard AI', null, null, false), ('premium', 'Premium AI', null, null, false);

create table public.user_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  plan_code text not null references public.subscription_plans,
  status text not null check (status in ('pending', 'active', 'past_due', 'cancelled', 'expired')),
  period_start timestamptz,
  period_end timestamptz,
  created_at timestamptz not null default now()
);
create unique index one_active_subscription on public.user_subscriptions (user_id) where status = 'active';

create table public.payment_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete restrict,
  subscription_id uuid references public.user_subscriptions,
  provider text not null,
  provider_reference text not null,
  amount_cents int not null check (amount_cents > 0),
  currency char(3) not null,
  status text not null check (status in ('pending', 'verified', 'failed', 'refunded')),
  created_at timestamptz not null default now(),
  unique (provider, provider_reference)        -- a repeated notification cannot be counted twice
);
create index on public.payment_records (user_id, created_at desc);

create table public.credit_balances (
  user_id uuid primary key references auth.users on delete cascade,
  balance int not null default 0 check (balance >= 0)
);
create table public.credit_transactions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  amount int not null check (amount <> 0),
  reason text not null check (reason in ('monthly', 'purchase', 'ai_usage', 'refund', 'adjustment')),
  reference text,
  created_at timestamptz not null default now()
);
create index on public.credit_transactions (user_id, created_at desc);

create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null default 'New conversation',
  created_at timestamptz not null default now()
);
create index on public.ai_conversations (user_id, created_at desc);
create table public.ai_messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.ai_conversations on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  credits_used int not null default 0 check (credits_used >= 0),
  created_at timestamptz not null default now()
);
create index on public.ai_messages (conversation_id, id);

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  published_at timestamptz
);

------------------------------------------------------------------ access
do $$
declare t text;
begin
  foreach t in array array['user_roles','profiles','courses','course_modules','lessons','enrollments','lesson_progress',
    'challenges','challenge_test_cases','challenge_submissions','snippets','achievements','subscription_plans',
    'user_subscriptions','payment_records','credit_balances','credit_transactions','ai_conversations','ai_messages','announcements']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to authenticated', t);
    execute format('create policy admin_read on public.%I for select to authenticated using ((select public.is_admin()))', t);
  end loop;
  -- Public catalogue
  foreach t in array array['courses','course_modules','lessons','challenges','subscription_plans'] loop
    execute format('grant select on public.%I to anon', t);
  end loop;
  -- Rows a student owns and may read
  foreach t in array array['user_roles','enrollments','lesson_progress','challenge_submissions','snippets','achievements',
    'user_subscriptions','payment_records','credit_balances','credit_transactions','ai_conversations']
  loop
    execute format('create policy own_read on public.%I for select to authenticated using (user_id = (select auth.uid()))', t);
  end loop;
end $$;

create policy published on public.courses for select to anon, authenticated using (published);
create policy published on public.course_modules for select to anon, authenticated using (exists (select 1 from public.courses c where c.slug = course_slug and c.published));
create policy published on public.lessons for select to anon, authenticated using (exists (select 1 from public.courses c where c.slug = course_slug and c.published));
create policy everyone on public.challenges for select to anon, authenticated using (true);
create policy samples_only on public.challenge_test_cases for select to authenticated using (is_sample);
create policy everyone on public.subscription_plans for select to anon, authenticated using (true);
create policy published on public.announcements for select to authenticated using (published_at <= now());

create policy own_read on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy own_update on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
grant update (name) on public.profiles to authenticated;

create policy own_insert on public.enrollments for insert to authenticated with check (user_id = (select auth.uid()));
grant insert (course_slug) on public.enrollments to authenticated;

-- Students choose which lesson, never whose it is or when it was finished.
create policy own_insert on public.lesson_progress for insert to authenticated with check (user_id = (select auth.uid()));
grant insert (course_slug, lesson_slug) on public.lesson_progress to authenticated;

create policy own_insert on public.challenge_submissions for insert to authenticated with check (user_id = (select auth.uid()) and graded_by = 'browser');
grant insert (challenge_slug, language, code, passed) on public.challenge_submissions to authenticated;

create policy own_insert on public.snippets for insert to authenticated with check (user_id = (select auth.uid()));
create policy own_update on public.snippets for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy own_delete on public.snippets for delete to authenticated using (user_id = (select auth.uid()));
grant insert (id, title, language, code), update (title, language, code, updated_at), delete on public.snippets to authenticated;

create policy own_read on public.ai_messages for select to authenticated
  using (exists (select 1 from public.ai_conversations c where c.id = conversation_id and c.user_id = (select auth.uid())));

------------------------------------------------------------------ new accounts
create function public.on_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(nullif(left(trim(new.raw_user_meta_data ->> 'name'), 60), ''), 'Student'));
  insert into public.user_roles (user_id) values (new.id);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.on_new_user();
revoke execute on function public.on_new_user() from public, anon, authenticated;
