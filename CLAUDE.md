# Golf Caddie

Full-stack golf round-tracking and stats app. The developer is a CS student
learning Next.js — briefly explain key decisions when making them.

## Stack

- **Next.js 15** (App Router, `src/` dir, `@/*` alias) + TypeScript + Tailwind v4
- **Prisma 7** + PostgreSQL on Neon
- **Auth.js (NextAuth v5 beta)** — Credentials (bcryptjs) + Google, JWT sessions
- **shadcn/ui** (Base UI variant) — components in `src/components/ui`
- **Vitest** — `pnpm test`
- **pnpm only** (no npm/yarn)

## Commands

- `pnpm dev` / `pnpm build` / `pnpm lint` / `pnpm test`
- `pnpm prisma migrate dev` — migrations (uses `DIRECT_URL`)
- `pnpm prisma db seed` — idempotent seed (Callippe Preserve; **placeholder scorecard data**)

## Conventions

- **Server actions over API routes for mutations.** Route handlers only where
  unavoidable (e.g. Auth.js handler at `src/app/api/auth/[...nextauth]/route.ts`).
- **Server components by default**; add `"use client"` only when needed
  (forms use `useActionState` against server actions).
- **Pure business logic lives in `src/lib`** (e.g. future handicap math) — no
  React, no DB calls, must be unit-testable with Vitest.
- Validation with zod (v4 — note `z.email()`, `z.flattenError()`); schemas in
  `src/lib/validations/`.
- Route groups: `(auth)` public pages, `(app)` protected pages.

## Architecture notes (gotchas)

- **Prisma 7**: config in `prisma.config.ts` (the CLI does NOT auto-load
  `.env.local` — dotenv is pointed at it there). Client is generated to
  `src/generated/prisma` (gitignored) — run `pnpm prisma generate` after
  cloning or schema changes. Runtime client (`src/lib/prisma.ts`) uses the
  Neon driver adapter with the **pooled** `DATABASE_URL`; CLI/migrations use
  the **direct** `DIRECT_URL`.
- **Auth split config**: `src/auth.config.ts` is edge-safe (imported by
  middleware — must never import Prisma/bcryptjs); `src/auth.ts` holds the
  adapter and providers. Route protection is deny-by-default in the
  `authorized` callback (public paths: `/`, `/login`, `/signup`).
- `User.passwordHash` is null for OAuth-only accounts.
- Env vars are documented in `.env.example`; real values in `.env.local`
  (gitignored). Never commit or print secrets.

## Phase roadmap

1. ✅ **Foundation** — scaffold, schema, auth, seed (this phase)
2. **Courses & rounds** — course browsing, start a round, hole-by-hole score
   entry (strokes, putts, FIR/GIR, penalties)
3. **Handicap math** — score differentials, WHS handicap index in `src/lib`
   (unit-tested), stats dashboard
4. **Maps & shots** — Mapbox course view, shot tracking with GPS points,
   plays-like distances
5. **Club intelligence** — club bag management, data-driven club suggestions

## Current state / TODO

- Seed scorecard for Callippe Preserve is **placeholder** — replace with real
  scorecard data (pars, stroke indexes, yardages, slope/rating, hole GPS).
- `RESEND_API_KEY` and `NEXT_PUBLIC_MAPBOX_TOKEN` are reserved for later
  phases (email, maps) — nothing uses them yet.
