# Implementation Plan - Gestão de Perfis e Dashboard Inicial

## Phase 1: Database Schema & Profiles
- [x] Task: Define and apply SQL for `profiles` table. (73f0892)
    - [x] Create table with `id` (FK to auth.users), `role` (enum: trainer, student), `full_name`.
    - [x] Set up Row Level Security (RLS) policies.
- [x] Task: Update Supabase client or helpers to handle profile retrieval. (09c0956)
- [x] Task: Create onboarding page for role selection. (67f5faa)

## Phase 2: Dashboard Structure & Redirection
- [x] Task: Implement middleware/logic for post-login redirection based on profile. (fbd2e92)
- [x] Task: Create Dashboard layout component (Brutalist style). (fbd2e92)
- [x] Task: Create placeholder pages for Trainer and Student dashboards. (fbd2e92)

## Phase 3: Auth Flow Refactoring (New Requirements)
- [x] Task: Refactor Home page (`/`) to act as Student Login (Magic Link only, no self-signup) with a footer link to the trainer portal. (45d1634)
- [x] Task: Refactor `/login` to act exclusively as the Trainer Portal. (45d1634)
- [x] Task: Restrict `/onboarding` so only Trainers use it (to set their name). (45d1634)

## Phase 4: Student Invite Feature (Server Action)
- [x] Task: Create a Server Action using the Supabase Service Role Key to invite users by email. (8e6a977)
- [x] Task: Update the Trainer Dashboard to include a basic form to invite a student using the Server Action. (8e6a977)

## Phase 5: Verification & Polish
- [x] Task: Add unit tests for onboarding and dashboard redirection. (3c30db8)
- [x] Task: Verify PWA installability and offline base on new pages. (07119b1)
- [x] Task: Conductor - User Manual Verification 'Gestão de Perfis e Dashboard Inicial'
