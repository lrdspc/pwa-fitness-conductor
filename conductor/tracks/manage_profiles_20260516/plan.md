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

## Phase 3: Verification & Polish
- [x] Task: Add unit tests for onboarding and dashboard redirection. (3c30db8)
- [x] Task: Verify PWA installability and offline base on new pages. (07119b1)
- [ ] Task: Conductor - User Manual Verification 'Gestão de Perfis e Dashboard Inicial'
