-- Add rest_seconds to workout_exercises
ALTER TABLE workout_exercises ADD COLUMN rest_seconds INTEGER DEFAULT 60 NOT NULL;
