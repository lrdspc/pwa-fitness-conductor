# Implementation Plan: Integração de Mídia e Galeria de Exercícios

## Phase 1: Database & Types
- [x] Task: Create Supabase migration to add `video_url` and `thumbnail_url` to `exercises` table. (438c201)
- [x] Task: Update `src/lib/types.ts` to include the new fields in `ExerciseEntry` and related types. (49d396a)

## Phase 2: Trainer Experience
- [x] Task: Update Workout Builder to display thumbnails of selected exercises. (97827f2)
- [x] Task: Add a simple exercise library view for trainers to preview existing media. (3908fae)

## Phase 3: Student Experience (Workout Player)
- [x] Task: Implement `ExerciseVideoModal` component. (84926cf)
- [x] Task: Integrate the modal trigger in `WorkoutPlayer.tsx`. (89629d6)
- [x] Task: Configure basic caching for thumbnails in `next.config.ts` (PWA). (548794d)
