-- ============================================================================
-- Pencil91 — Supabase Database Schema (PostgreSQL + RLS + Storage Setup)
-- Designed for Classes 8, 9 & 10 (New NCERT Curriculum & Indian School Olympiads)
-- Paste this entire file into Supabase Dashboard -> SQL Editor -> Run.
-- ============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. TABLES
-- ============================================================================

-- 1.1 Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  student_class text check (student_class in ('Class 8', 'Class 9', 'Class 10')),
  school_name text default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

-- 1.2 Classes
create table if not exists public.classes (
  id text primary key,
  name text not null unique check (name in ('Class 8', 'Class 9', 'Class 10'))
);

-- 1.3 Subjects
create table if not exists public.subjects (
  id text primary key default gen_random_uuid()::text,
  class_id text not null references public.classes (id) on delete cascade,
  name text not null,
  unique (class_id, name)
);

-- 1.4 Chapters (New NCERT Sequential Syllabus)
create table if not exists public.chapters (
  id text primary key default gen_random_uuid()::text,
  subject_id text not null references public.subjects (id) on delete cascade,
  chapter_number integer not null,
  title text not null,
  description text default '',
  unique (subject_id, chapter_number)
);

-- 1.5 Notes (Markdown + optional downloadable PDF in Supabase Storage)
create table if not exists public.notes (
  id text primary key default gen_random_uuid()::text,
  chapter_id text not null references public.chapters (id) on delete cascade,
  title text not null,
  content_markdown text not null default '',
  pdf_url text,
  created_at timestamptz not null default now()
);

-- 1.6 Videos (External Link or Direct Upload to `videos` bucket)
create table if not exists public.videos (
  id text primary key default gen_random_uuid()::text,
  chapter_id text not null references public.chapters (id) on delete cascade,
  title text not null,
  source_type text not null default 'link' check (source_type in ('link', 'upload')),
  video_url text not null,
  duration text default '15:00',
  created_at timestamptz not null default now()
);

-- 1.7 Olympiad Categories
create table if not exists public.olympiad_categories (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  short_code text not null unique,
  description text default ''
);

-- 1.8 Tests (Chapter Mock Tests & 5-Year Olympiad PYQs)
create table if not exists public.tests (
  id text primary key default gen_random_uuid()::text,
  chapter_id text references public.chapters (id) on delete cascade,
  olympiad_id text references public.olympiad_categories (id) on delete cascade,
  class_id text not null references public.classes (id) on delete cascade,
  year integer,
  title text not null,
  mock_number integer not null default 1,
  is_paid boolean not null default false,
  price numeric(10, 2) not null default 0,
  total_marks integer not null default 20,
  duration_minutes integer not null default 30,
  constraint test_belongs_to_chapter_or_olympiad
    check (chapter_id is not null or olympiad_id is not null)
);

-- 1.9 Questions (MCQ, Short Answer, Long Answer)
create table if not exists public.questions (
  id text primary key default gen_random_uuid()::text,
  test_id text not null references public.tests (id) on delete cascade,
  type text not null check (type in ('mcq', 'short', 'long')),
  question_text text not null,
  options_json jsonb, -- Array of 4 strings for MCQs; null for short/long
  correct_answer text not null,
  marks integer not null default 1
);

-- 1.10 Test Attempts
create table if not exists public.test_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  test_id text not null references public.tests (id) on delete cascade,
  answers_json jsonb not null default '{}'::jsonb,
  score numeric(10, 2) not null default 0,
  created_at timestamptz not null default now()
);

-- 1.11 User Purchases (For Paid Test Series / Razorpay Integration)
create table if not exists public.user_purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  test_id text not null references public.tests (id) on delete cascade,
  payment_status text not null default 'pending' check (payment_status in ('pending', 'completed')),
  payment_ref text,
  unlocked_at timestamptz not null default now(),
  unique (user_id, test_id)
);

-- Useful Indexes
create index if not exists idx_subjects_class on public.subjects (class_id);
create index if not exists idx_chapters_subject on public.chapters (subject_id, chapter_number);
create index if not exists idx_notes_chapter on public.notes (chapter_id);
create index if not exists idx_videos_chapter on public.videos (chapter_id);
create index if not exists idx_tests_chapter on public.tests (chapter_id);
create index if not exists idx_tests_olympiad on public.tests (olympiad_id, class_id, year);
create index if not exists idx_questions_test on public.questions (test_id);
create index if not exists idx_attempts_user on public.test_attempts (user_id, created_at desc);
create index if not exists idx_purchases_user on public.user_purchases (user_id);

-- ============================================================================
-- 2. HELPER FUNCTIONS & TRIGGERS
-- ============================================================================

-- Admin role check helper (SECURITY DEFINER avoids recursive RLS lookup)
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Automatically create a student profile row when a user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    'student'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Prevent students from escalating their own role via UPDATE
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'Only administrators can change user roles.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before update on public.profiles
  for each row execute procedure public.protect_profile_role();

-- ============================================================================
-- 3. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.subjects enable row level security;
alter table public.chapters enable row level security;
alter table public.notes enable row level security;
alter table public.videos enable row level security;
alter table public.olympiad_categories enable row level security;
alter table public.tests enable row level security;
alter table public.questions enable row level security;
alter table public.test_attempts enable row level security;
alter table public.user_purchases enable row level security;

-- Profiles
create policy "Users can view own profile or admins view all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

-- Public Read Curriculum Tables (Admin Write)
create policy "Public read classes" on public.classes for select using (true);
create policy "Admin manage classes" on public.classes for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read subjects" on public.subjects for select using (true);
create policy "Admin manage subjects" on public.subjects for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read chapters" on public.chapters for select using (true);
create policy "Admin manage chapters" on public.chapters for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read notes" on public.notes for select using (true);
create policy "Admin manage notes" on public.notes for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read videos" on public.videos for select using (true);
create policy "Admin manage videos" on public.videos for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read olympiad_categories" on public.olympiad_categories for select using (true);
create policy "Admin manage olympiad_categories" on public.olympiad_categories for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read tests" on public.tests for select using (true);
create policy "Admin manage tests" on public.tests for all using (public.is_admin()) with check (public.is_admin());

-- Questions: readable for Free tests, purchased Paid tests, or Admins
create policy "Read questions for free or unlocked tests"
  on public.questions for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.tests t
      where t.id = questions.test_id
        and (
          t.is_paid = false
          or exists (
            select 1 from public.user_purchases p
            where p.test_id = t.id
              and p.user_id = auth.uid()
              and p.payment_status = 'completed'
          )
        )
    )
  );
create policy "Admin manage questions" on public.questions for all using (public.is_admin()) with check (public.is_admin());

-- Test Attempts: users manage their own; admins can view all
create policy "Users view own attempts or admin"
  on public.test_attempts for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Users insert own attempts"
  on public.test_attempts for insert
  with check (auth.uid() = user_id);

-- User Purchases: users view own; inserts via user/webhook (verify server-side in prod!)
create policy "Users view own purchases or admin"
  on public.user_purchases for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Users insert own purchases"
  on public.user_purchases for insert
  with check (auth.uid() = user_id);

create policy "Admins manage purchases"
  on public.user_purchases for all
  using (public.is_admin()) with check (public.is_admin());

-- ============================================================================
-- 4. STORAGE BUCKETS & POLICIES (`notes-pdfs` and `videos`)
-- ============================================================================
-- Run this section to automatically create the public storage buckets and RLS.
-- Alternatively create them manually in Supabase Dashboard -> Storage -> New bucket
-- with "Public bucket" enabled.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('notes-pdfs', 'notes-pdfs', true, 52428800, array['application/pdf']),
  ('videos', 'videos', true, 524288000, array['video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do nothing;

-- Public read access to both buckets
create policy "Public read notes-pdfs"
  on storage.objects for select
  using (bucket_id = 'notes-pdfs');

create policy "Admin write notes-pdfs"
  on storage.objects for insert
  with check (bucket_id = 'notes-pdfs' and public.is_admin());

create policy "Admin delete notes-pdfs"
  on storage.objects for delete
  using (bucket_id = 'notes-pdfs' and public.is_admin());

create policy "Public read videos"
  on storage.objects for select
  using (bucket_id = 'videos');

create policy "Admin write videos"
  on storage.objects for insert
  with check (bucket_id = 'videos' and public.is_admin());

create policy "Admin delete videos"
  on storage.objects for delete
  using (bucket_id = 'videos' and public.is_admin());

-- ============================================================================
-- 5. SAMPLE SEED DATA (New NCERT Classes 8, 9, 10 + 5 Mock Tests + Olympiads)
-- ============================================================================

insert into public.classes (id, name) values
  ('class-8', 'Class 8'),
  ('class-9', 'Class 9'),
  ('class-10', 'Class 10')
on conflict (id) do nothing;

insert into public.subjects (id, class_id, name) values
  ('sub-8-math', 'class-8', 'Mathematics'),
  ('sub-8-sci', 'class-8', 'Science'),
  ('sub-9-math', 'class-9', 'Mathematics'),
  ('sub-9-sci', 'class-9', 'Science'),
  ('sub-10-math', 'class-10', 'Mathematics'),
  ('sub-10-sci', 'class-10', 'Science')
on conflict (id) do nothing;

insert into public.chapters (id, subject_id, chapter_number, title, description) values
  ('ch-8-math-1', 'sub-8-math', 1, 'Rational Numbers', 'Closure, commutativity, associativity, and representation of rational numbers.'),
  ('ch-8-sci-1', 'sub-8-sci', 1, 'Crop Production and Management', 'Agricultural practices, kharif & rabi crops, irrigation, and storage.'),
  ('ch-9-math-1', 'sub-9-math', 1, 'Number Systems', 'Irrational numbers, real numbers on the number line, and laws of exponents.'),
  ('ch-9-sci-1', 'sub-9-sci', 1, 'Matter in Our Surroundings', 'States of matter, latent heat, evaporation, and interconversion.'),
  ('ch-10-math-1', 'sub-10-math', 1, 'Real Numbers', 'Fundamental Theorem of Arithmetic, HCF & LCM, and proofs of irrationality.'),
  ('ch-10-sci-1', 'sub-10-sci', 1, 'Chemical Reactions and Equations', 'Balancing chemical equations and types of reactions with NCERT activities.')
on conflict (id) do nothing;

insert into public.olympiad_categories (id, name, short_code, description) values
  ('oly-imo', 'SOF International Mathematics Olympiad', 'SOF IMO', 'Logical reasoning, mathematical reasoning, everyday math, and achievers section.'),
  ('oly-nso', 'SOF National Science Olympiad', 'SOF NSO', 'Conceptual physics, chemistry, biology, and higher-order thinking problems.'),
  ('oly-ieo', 'SOF International English Olympiad', 'SOF IEO', 'Grammar, reading comprehension, spoken & written expression.'),
  ('oly-sz', 'SilverZone International Olympiad of Mathematics', 'SilverZone', 'Challenging analytical problems designed for national math talent search.'),
  ('oly-ioqm', 'Indian Olympiad Qualifier in Mathematics', 'IOQM/PRMO', 'HBCSE Olympiad pathway covering algebra, number theory, geometry, and combinatorics.')
on conflict (id) do nothing;

insert into public.notes (id, chapter_id, title, content_markdown, pdf_url) values
  (
    'note-10-math-1',
    'ch-10-math-1',
    'Real Numbers — Complete New NCERT Notes',
    '# Real Numbers (Class 10 NCERT)

## Fundamental Theorem of Arithmetic
Every composite number can be expressed (factorised) as a product of primes, and this factorisation is **unique**, apart from the order in which the prime factors occur.

- **HCF(a, b)** = Product of the smallest power of each common prime factor.
- **LCM(a, b)** = Product of the greatest power of each prime factor involved.
- **Key Identity:** For any two positive integers `a` and `b`, `HCF(a, b) × LCM(a, b) = a × b`.

## Revisiting Irrational Numbers
If a prime `p` divides `a²`, then `p` divides `a`, where `a` is a positive integer. This theorem is used to prove √2, √3, and √5 are irrational via contradiction.',
    null
  ),
  (
    'note-9-sci-1',
    'ch-9-sci-1',
    'Matter in Our Surroundings — Quick Revision Notes',
    '# Matter in Our Surroundings (Class 9 NCERT)

## Characteristics of Particles
1. Particles of matter have space between them.
2. Particles of matter are continuously moving.
3. Particles of matter attract each other.

## Evaporation Factors
Rate of evaporation **increases** with:
- Increase in surface area
- Increase in temperature
- Decrease in humidity
- Increase in wind speed',
    null
  ),
  (
    'note-8-math-1',
    'ch-8-math-1',
    'Rational Numbers — Core Properties Summary',
    '# Rational Numbers (Class 8 NCERT)

A rational number can be written in the form `p/q`, where `p` and `q` are integers and `q ≠ 0`.

- **Additive Identity:** `0` (`a + 0 = a`)
- **Multiplicative Identity:** `1` (`a × 1 = a`)
- **Distributivity:** `a(b + c) = ab + ac`',
    null
  )
on conflict (id) do nothing;

insert into public.videos (id, chapter_id, title, source_type, video_url, duration) values
  ('vid-10-math-1', 'ch-10-math-1', 'Fundamental Theorem of Arithmetic & HCF/LCM', 'link', 'https://www.youtube.com/watch?v=9G6bY8S3C7M', '18:40'),
  ('vid-9-sci-1', 'ch-9-sci-1', 'States of Matter & Latent Heat Explained', 'link', 'https://www.youtube.com/watch?v=QQsybALJoew', '14:25'),
  ('vid-8-math-1', 'ch-8-math-1', 'Properties of Rational Numbers with Examples', 'link', 'https://www.youtube.com/watch?v=h--PfS3E9Ao', '12:15')
on conflict (id) do nothing;

-- 5 Mock Tests for Class 10 Maths Chapter 1 (3 Free + 2 Paid)
insert into public.tests (id, chapter_id, olympiad_id, class_id, year, title, mock_number, is_paid, price, total_marks, duration_minutes) values
  ('test-10m1-mock1', 'ch-10-math-1', null, 'class-10', null, 'Mock Test 1: Prime Factorisation Basics', 1, false, 0, 15, 20),
  ('test-10m1-mock2', 'ch-10-math-1', null, 'class-10', null, 'Mock Test 2: HCF & LCM Applications', 2, false, 0, 15, 20),
  ('test-10m1-mock3', 'ch-10-math-1', null, 'class-10', null, 'Mock Test 3: Proofs of Irrationality', 3, false, 0, 20, 25),
  ('test-10m1-mock4', 'ch-10-math-1', null, 'class-10', null, 'Mock Test 4: CBSE Board Competency Set', 4, true, 99, 25, 30),
  ('test-10m1-mock5', 'ch-10-math-1', null, 'class-10', null, 'Mock Test 5: Full Chapter Grand Mock (HOTS)', 5, true, 149, 30, 40)
on conflict (id) do nothing;

-- Sample Olympiad PYQ Tests (2021-2025)
insert into public.tests (id, chapter_id, olympiad_id, class_id, year, title, mock_number, is_paid, price, total_marks, duration_minutes) values
  ('test-oly-imo-10-2025', null, 'oly-imo', 'class-10', 2025, 'SOF IMO Class 10 — 2025 Official PYQ', 1, false, 0, 20, 30),
  ('test-oly-imo-10-2024', null, 'oly-imo', 'class-10', 2024, 'SOF IMO Class 10 — 2024 Official PYQ', 2, false, 0, 20, 30),
  ('test-oly-imo-10-2023', null, 'oly-imo', 'class-10', 2023, 'SOF IMO Class 10 — 2023 Official PYQ', 3, true, 79, 20, 30),
  ('test-oly-imo-10-2022', null, 'oly-imo', 'class-10', 2022, 'SOF IMO Class 10 — 2022 Official PYQ', 4, true, 79, 20, 30),
  ('test-oly-imo-10-2021', null, 'oly-imo', 'class-10', 2021, 'SOF IMO Class 10 — 2021 Official PYQ', 5, true, 79, 20, 30)
on conflict (id) do nothing;

-- Sample Questions (MCQ + Short + Long) for Mock Test 1
insert into public.questions (id, test_id, type, question_text, options_json, correct_answer, marks) values
  ('q-10m1-1', 'test-10m1-mock1', 'mcq', 'The prime factorisation of 140 is:', '["2 × 5 × 7", "2² × 5 × 7", "2² × 5² × 7", "2 × 3 × 5 × 7"]'::jsonb, '2² × 5 × 7', 2),
  ('q-10m1-2', 'test-10m1-mock1', 'mcq', 'If HCF(306, 657) = 9, then LCM(306, 657) is:', '["22338", "23238", "21338", "22383"]'::jsonb, '22338', 2),
  ('q-10m1-3', 'test-10m1-mock1', 'short', 'Explain why 7 × 11 × 13 + 13 is a composite number.', null, 'Taking 13 common gives 13 × (7 × 11 + 1) = 13 × 78. Since it has prime factors other than 1 and itself, it is composite.', 4),
  ('q-10m1-4', 'test-10m1-mock1', 'long', 'Prove that √5 is an irrational number using the method of contradiction.', null, 'Assume √5 = p/q in lowest terms (coprime integers, q ≠ 0). Squaring gives 5q² = p², so 5 divides p. Let p = 5k; substituting gives q² = 5k², so 5 divides q. This contradicts that p and q are coprime. Hence √5 is irrational.', 7)
on conflict (id) do nothing;

-- ============================================================================
-- TO PROMOTE A USER TO ADMIN AFTER SIGNUP:
-- update public.profiles set role = 'admin' where email = 'you@example.com';
-- ============================================================================
