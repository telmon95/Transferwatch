# TransferHub

A production-ready football transfer tracker built with **Next.js 15** (App Router),
**TypeScript**, **Tailwind CSS**, and **Supabase** (Auth + PostgreSQL).

Track transfers, explore clubs and players, compare talent head-to-head, and
build a personal watchlist — with dark mode, responsive navigation, loading
skeletons, and error boundaries throughout.

## Features

- **Home** — hero, feature highlights, latest transfers, and top-rated players.
- **Latest Transfers** — filter by status (completed / negotiating / rumour), club, and search.
- **Clubs** — browse by league, with per-club detail pages (squad + transfer activity).
- **Players** — filter by position, club, and sort by value / rating / age / name, with detail pages.
- **Compare** — pick up to three players and compare stats side by side (best value highlighted).
- **Watchlist** — save players (persisted locally, ready to sync to Supabase).
- **Profile** — edit name, favourite club, and bio (backed by the `profiles` table).
- **Settings** — theme selection, notification preferences, and account management.
- **Auth** — email/password sign in & sign up via Supabase, with route protection middleware.

## Tech stack

| Concern         | Choice                                  |
| --------------- | --------------------------------------- |
| Framework       | Next.js 15 (App Router, RSC)            |
| Language        | TypeScript                              |
| Styling         | Tailwind CSS v4 + CSS variables         |
| Auth & Database | Supabase (Auth + PostgreSQL)            |
| Theming         | `next-themes` (class-based dark mode)   |
| Icons           | `lucide-react`                          |

## Architecture

Feature-based, colocating each domain's UI, data-access, and logic:

```
src/
├── app/                      # App Router routes (pages, layouts, loading, error)
│   ├── transfers/  clubs/  players/  compare/  watchlist/  profile/  settings/
│   ├── auth/                 # login, sign-up, OAuth callback
│   ├── layout.tsx            # providers, navbar, footer
│   ├── error.tsx  global-error.tsx  not-found.tsx
├── features/                 # Feature modules (feature-based architecture)
│   ├── transfers/  clubs/  players/  compare/  watchlist/  auth/  profile/  settings/
│   │   ├── api.ts            # data-access layer (mock today, Supabase-ready)
│   │   └── components/       # feature-specific UI
├── components/
│   ├── ui/                   # reusable primitives (button, card, skeleton, switch…)
│   ├── layout/               # navbar, footer, page header, auth gate
│   └── providers/            # theme provider
├── lib/
│   ├── supabase/             # browser / server / middleware clients + config
│   ├── mock/                 # seed dataset (clubs, players, transfers)
│   ├── constants.ts  utils.ts
├── types/                    # domain + database types
└── middleware.ts             # session refresh + protected-route guard

supabase/
└── migrations/0001_init.sql  # schema, RLS policies, profile trigger
```

The data-access layer (`features/*/api.ts`) reads from a typed mock dataset so
the app is fully functional out of the box. The SQL schema mirrors these shapes,
so going live is a matter of swapping the mock reads for Supabase queries.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: add Supabase credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> The app runs **without** Supabase credentials — auth-dependent features show a
> friendly "not configured" state instead of crashing. Add the two
> `NEXT_PUBLIC_SUPABASE_*` env vars to enable sign in, profiles, and cloud sync.

## Database setup (optional)

1. Create a project at [supabase.com](https://supabase.com).
2. Run `supabase/migrations/0001_init.sql` in the SQL editor.
3. Copy the project URL and anon key into `.env.local`.

## Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the dev server            |
| `npm run build` | Production build                |
| `npm run start` | Serve the production build      |
| `npm run lint`  | Run ESLint                      |
