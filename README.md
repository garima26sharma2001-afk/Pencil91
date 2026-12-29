# Pencil91 — New NCERT & Indian Olympiads EdTech Platform

Modern, responsive, distraction-free EdTech web application built for Indian students studying **Classes 8, 9, and 10** aligned with the **New NCERT Curriculum** and major **Indian School Olympiads (SOF IMO, NSO, IEO, SilverZone, IOQM/PRMO)**.

## Tech Stack
- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Markdown Rendering:** `react-markdown` + `remark-gfm`
- **Backend & Auth:** Supabase (`@supabase/supabase-js` + `@supabase/ssr`)
- **Storage:** Supabase Storage (`notes-pdfs` and `videos` buckets)
- **AI Tutor Endpoint:** `/api/ai-answer` (supports Google Gemini API and OpenAI API via `AI_API_KEY`, with automatic local demo tutor fallback)

## Instant Demo Mode (Zero Setup)
The app works **immediately out of the box** before adding live Supabase or AI keys:
- Visit `/login` and click **Demo Student** or **Demo Admin**
- Rich seed data loads automatically covering Classes 8, 9 & 10, New NCERT Markdown notes, video lectures, **5 Mock Tests** per featured chapter (mix of Free & Paid), and **2021–2025 Olympiad PYQs**
- Changes (profile edits, unlocked paid tests, test attempts, admin CRUD) persist in `localStorage`

## Project Structure
```text
├── .env.example
├── supabase_schema.sql
├── src/
│   ├── app/
│   │   ├── api/ai-answer/route.ts   # Modular Gemini / OpenAI AI tutor endpoint
│   │   ├── admin/page.tsx           # Protected Admin Dashboard
│   │   ├── chapter/[chapterId]/page.tsx  # Notes, Video Lectures & 5+ Mock Tests
│   │   ├── class/[classId]/page.tsx      # Class & Subject Chapter Explorer
│   │   ├── login/page.tsx           # Google OAuth, Email Auth & Onboarding
│   │   ├── olympiads/page.tsx       # 5-Year Indian Olympiad PYQ Hub
│   │   ├── profile/page.tsx         # Student Dashboard, Attempts & Unlocks
│   │   ├── test/[testId]/page.tsx   # Test Engine (MCQ/Short/Long) + AI Chat Drawer
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                 # Pencil91 Home Page
│   ├── components/
│   │   ├── AIAnswerDrawer.tsx
│   │   ├── AuthProvider.tsx
│   │   ├── Footer.tsx
│   │   ├── Logo.tsx
│   │   ├── Navbar.tsx
│   │   ├── QuickSearchModal.tsx
│   │   └── UnlockTestModal.tsx
│   ├── lib/
│   │   ├── supabase/ (client.ts, server.ts, config.ts)
│   │   ├── data-service.ts          # Hybrid Supabase + localStorage repository
│   │   ├── seed-data.ts             # Classes 8–10, 5 Mocks & 5-Yr Olympiad PYQs
│   │   └── utils.ts
│   └── types/database.ts
```

## Live Setup (Supabase + AI API)
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Copy `.env.example` to `.env.local`:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `AI_API_KEY`.
3. **Run `supabase_schema.sql`:**
   Paste the entire contents of `supabase_schema.sql` into **Supabase Dashboard → SQL Editor → Run**. This creates:
   - All 11 tables (`profiles`, `classes`, `subjects`, `chapters`, `notes`, `videos`, `olympiad_categories`, `tests`, `questions`, `test_attempts`, `user_purchases`)
   - Row Level Security (RLS) policies + triggers
   - Public storage buckets `notes-pdfs` and `videos` with admin upload policies
   - Sample NCERT & Olympiad seed data
4. **Enable Google OAuth (optional):**
   In Supabase Dashboard → Authentication → Providers → Google, enable Google and add `http://localhost:3000/login?onboarding=1` to your allowed redirect URLs.
5. **Promote an Admin user:**
   After signing up via `/login`, run in Supabase SQL Editor:
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```
6. **Start the dev server:**
   ```bash
   npm run dev
   ```
