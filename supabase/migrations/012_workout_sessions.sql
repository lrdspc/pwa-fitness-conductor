-- Workout sessions table for tracking training state
CREATE TABLE public.workout_sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  workout_id UUID REFERENCES public.workouts(id) ON DELETE CASCADE NOT NULL,
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  status TEXT CHECK (status IN ('started', 'paused', 'completed', 'abandoned')) NOT NULL DEFAULT 'started',
  started_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE,
  current_exercise_index INT NOT NULL DEFAULT 0,
  total_sets_completed INT NOT NULL DEFAULT 0,
  total_volume NUMERIC NOT NULL DEFAULT 0
);

-- RLS for workout sessions
ALTER TABLE public.workout_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can manage their own sessions" ON public.workout_sessions
  FOR ALL USING (auth.uid() = student_id);

CREATE POLICY "Trainers can view their students sessions" ON public.workout_sessions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.workouts
      WHERE public.workouts.id = public.workout_sessions.workout_id
      AND public.workouts.trainer_id = auth.uid()
    )
  );

-- Indexes
CREATE INDEX IF NOT EXISTS idx_workout_sessions_student_id ON public.workout_sessions(student_id);
CREATE INDEX IF NOT EXISTS idx_workout_sessions_workout_id ON public.workout_sessions(workout_id);
CREATE INDEX IF NOT EXISTS idx_workout_sessions_status ON public.workout_sessions(status);
CREATE INDEX IF NOT EXISTS idx_workout_sessions_started_at ON public.workout_sessions(started_at DESC);
