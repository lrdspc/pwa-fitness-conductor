<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# PWA Fitness Conductor — Agent Guide

Next.js 15.5 App Router PWA for personal trainers. Deployed on Vercel, backend on Supabase.

## Commands

```bash
npm run dev        # dev server (PWA disabled in dev)
npm run build      # production build
npm test           # vitest run (all tests)
npm run lint       # eslint
npx tsc --noEmit   # typecheck (no dedicated script)
```

**Pre-commit order:** `lint → tsc --noEmit → test`

## Key Toolchain Quirks

- **Zod v4** — API differs from Zod v3. Do not assume v3 patterns.
- **PWA via `@ducanh2912/next-pwa`** — service worker is **disabled in development** (`next.config.ts:6`). PWA only works after `npm run build`.
- **Path alias** — `@/*` maps to `./src/*` (both TypeScript and Vitest).
- **ESLint rules** — semicolons required, single quotes, 2-space indent, `no-explicit-any` is an error. Test files are ignored by eslint.
- **Coverage threshold** — 80% on statements, branches, functions, lines. Layouts and pages are excluded from coverage (`vitest.config.ts:25-28`).

## Environment

Copy `.env.example` → `.env.local`. Requires:
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SITE_URL`
- VAPID keys for push notifications (`NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`)

## Architecture

```
src/app/          # App Router routes, Server Actions, layouts
src/components/   # UI components (Brutalist CSS), ClientProviders, ErrorBoundary
src/lib/          # Supabase client, providers, types, validations, utils
src/test/         # Vitest setup
supabase/migrations/  # SQL migrations (numbered, applied in order)
conductor/        # Project docs, style guides, feature tracks
```

- Two user roles: trainers (treinadores) and students (alunos), enforced via Supabase RLS.
- Supabase SSR client in `src/lib/supabase/`.
- TanStack Query v5 for client state.

## Testing

- **Framework:** Vitest + React Testing Library + jsdom.
- **Setup:** `src/test/setup.ts`
- **Run single test:** `npx vitest run path/to/file.test.tsx`
- **Watch mode:** `npx vitest`
- **With coverage:** `npx vitest run --coverage`
- Mock Supabase clients in tests. Test both success and failure paths.

## Workflow Conventions

- **TDD required** — write failing tests first, then implement.
- **Conventional commits** — `type(scope): description`
- **Code style guides** in `conductor/code_styleguides/`
- **Feature tracks** tracked in `conductor/tracks/`

## Deployment

Push to `main` → Vercel auto-deploys. Database migrations in `supabase/migrations/` must be applied separately to Supabase.
