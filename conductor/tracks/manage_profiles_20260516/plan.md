# Implementation Plan - Gestão de Perfis e Dashboard Inicial

## Phase 1: Database Schema & Profiles
- [~] Task: Define and apply SQL for `profiles` table.
    - [ ] Create table with `id` (FK to auth.users), `role` (enum: trainer, student), `full_name`.
    - [ ] Set up Row Level Security (RLS) policies.
- [ ] Task: Update Supabase client or helpers to handle profile retrieval.
- [ ] Task: Create onboarding page for role selection.

## Phase 2: Dashboard Structure & Redirection
- [ ] Task: Implement middleware/logic for post-login redirection based on profile.
- [ ] Task: Create Dashboard layout component (Brutalist style).
- [ ] Task: Create placeholder pages for Trainer and Student dashboards.

## Phase 3: Verification & Polish
- [ ] Task: Add unit tests for onboarding and dashboard redirection.
- [ ] Task: Verify PWA installability and offline base on new pages.
- [ ] Task: Conductor - User Manual Verification 'Gestão de Perfis e Dashboard Inicial'
