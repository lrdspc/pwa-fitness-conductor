-- 1. Add trainer_id to profiles for easier student management
-- (Already added in 001_create_profiles.sql, kept here for backward compatibility)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'trainer_id'
  ) THEN
    ALTER TABLE public.profiles ADD COLUMN trainer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL;
  END IF;
END $$;

-- 2. Create Workout Logs table to store execution data
CREATE TABLE public.workout_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  workout_id UUID REFERENCES public.workouts(id) ON DELETE CASCADE NOT NULL,
  exercise_id UUID REFERENCES public.exercises(id) NOT NULL,
  weight NUMERIC NOT NULL,
  reps INT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Enhance Assessments with physical metrics
ALTER TABLE public.assessments ADD COLUMN measurements JSONB DEFAULT '{}'::jsonb;
-- Example JSONB structure: { "arm": 35, "waist": 80, "chest": 100 }

-- 4. Fix Row Level Security (RLS)

-- Students MUST be able to see the exercises in their assigned workouts
CREATE POLICY "Students can view exercises in their workouts" ON public.workout_exercises
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.workouts 
    WHERE public.workouts.id = public.workout_exercises.workout_id 
    AND public.workouts.student_id = auth.uid()
  )
);

-- RLS for Workout Logs
ALTER TABLE public.workout_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can manage their own logs" ON public.workout_logs
FOR ALL USING (auth.uid() = student_id);

CREATE POLICY "Trainers can view their students logs" ON public.workout_logs
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.workouts 
    WHERE public.workouts.id = public.workout_logs.workout_id 
    AND public.workouts.trainer_id = auth.uid()
  )
);

-- 5. Seed some initial exercises
INSERT INTO public.exercises (name, description) VALUES
('Agachamento Livre', 'Foco em quadríceps e glúteos.'),
('Supino Reto', 'Foco em peitoral maior.'),
('Levantamento Terra', 'Foco em cadeia posterior.'),
('Remada Curvada', 'Foco em dorsais.'),
('Desenvolvimento Militar', 'Foco em deltoides.')
ON CONFLICT DO NOTHING;
