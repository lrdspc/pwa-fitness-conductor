# Track: Student Lifecycle & Assessment

## Phase 1: Anamnesis & Assessment Data Model
- [x] Task: Create `assessments` table in Supabase (student_id, trainer_id, objective, experience_level, limitations, weight, height).
- [x] Task: Set up RLS policies for `assessments` (Trainers can read/write their students' assessments, students can read their own).
- [x] Task: Create TypeScript types and server actions for assessments. (f92281e)

## Phase 2: Trainer - New Student Onboarding Flow
- [x] Task: Create a multi-step form for creating a student in the Trainer Dashboard. (fa5d942)
- [x] Task: Step 1: Basic Info (Name, Email). (fa5d942)
- [x] Task: Step 2: Assessment Data (Goals, Metrics, Limitations). (fa5d942)
- [x] Task: Integrate form with the existing `inviteStudent` action and create the assessment record simultaneously. (fa5d942)

## Phase 3: Student Onboarding Validation
- [x] Task: Update Student Dashboard to display their current goals/assessment. (a636641)
- [x] Task: Ensure the student receives the activation link and is directed correctly. (a636641)
