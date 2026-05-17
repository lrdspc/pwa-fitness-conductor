-- Add RPE (Rate of Perceived Exertion) and notes to workout logs
ALTER TABLE public.workout_logs ADD COLUMN rpe INT CHECK (rpe >= 1 AND rpe <= 10);
ALTER TABLE public.workout_logs ADD COLUMN notes TEXT;
