# Track: Student Lifecycle & Assessment

## Phase 1: Anamnesis & Assessment Data Model
- [x] Task: Create `assessments` table in Supabase (student_id, trainer_id, objective, experience_level, limitations, weight, height).
- [x] Task: Set up RLS policies for `assessments` (Trainers can read/write their students' assessments, students can read their own).
- [x] Task: Create TypeScript types and server actions for assessments. (f92281e)

## Phase 2: Trainer - New Student Onboarding Flow
- [ ] Task: Create a multi-step form for creating a student in the Trainer Dashboard.
- [ ] Task: Step 1: Basic Info (Name, Email).
- [ ] Task: Step 2: Assessment Data (Goals, Metrics, Limitations).
- [ ] Task: Integrate form with the existing `inviteStudent` action and create the assessment record simultaneously.

## Phase 3: Student Onboarding Validation
- [ ] Task: Update Student Dashboard to display their current goals/assessment.
- [ ] Task: Ensure the student receives the activation link and is directed correctly.
