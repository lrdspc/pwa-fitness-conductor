-- Workouts table
CREATE TABLE workouts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  trainer_id UUID REFERENCES profiles(id) NOT NULL,
  student_id UUID REFERENCES profiles(id) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Exercises table
CREATE TABLE exercises (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT
);

-- Workout Exercises (join table)
CREATE TABLE workout_exercises (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  workout_id UUID REFERENCES workouts(id) ON DELETE CASCADE NOT NULL,
  exercise_id UUID REFERENCES exercises(id) NOT NULL,
  sets INT NOT NULL,
  reps TEXT NOT NULL,
  weight_kg NUMERIC,
  order_index INT NOT NULL
);

-- RLS Policies
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Trainers can create and view their workouts" ON workouts FOR ALL USING (auth.uid() = trainer_id);
CREATE POLICY "Students can view their workouts" ON workouts FOR SELECT USING (auth.uid() = student_id);
CREATE POLICY "Public read for exercises" ON exercises FOR SELECT USING (true);
CREATE POLICY "Trainers can manage workout exercises" ON workout_exercises FOR ALL USING (
  EXISTS (SELECT 1 FROM workouts WHERE workouts.id = workout_exercises.workout_id AND workouts.trainer_id = auth.uid())
);
