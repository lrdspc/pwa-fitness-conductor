-- Enable UUID extension if not already enabled
-- Workout templates for reusable training programs
CREATE TABLE public.workout_templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  trainer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Template exercises (join table)
CREATE TABLE public.template_exercises (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  template_id UUID REFERENCES public.workout_templates(id) ON DELETE CASCADE NOT NULL,
  exercise_id UUID REFERENCES public.exercises(id) NOT NULL,
  sets INT NOT NULL,
  reps TEXT NOT NULL,
  weight_kg NUMERIC,
  order_index INT NOT NULL,
  rest_seconds INTEGER NOT NULL DEFAULT 60
);

-- RLS for workout templates
ALTER TABLE public.workout_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.template_exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Trainers can manage their own templates" ON public.workout_templates
  FOR ALL USING (auth.uid() = trainer_id);

CREATE POLICY "Trainers can manage template exercises" ON public.template_exercises
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.workout_templates
      WHERE public.workout_templates.id = public.template_exercises.template_id
      AND public.workout_templates.trainer_id = auth.uid()
    )
  );

-- Indexes
CREATE INDEX IF NOT EXISTS idx_workout_templates_trainer_id ON public.workout_templates(trainer_id);
CREATE INDEX IF NOT EXISTS idx_template_exercises_template_id ON public.template_exercises(template_id);
