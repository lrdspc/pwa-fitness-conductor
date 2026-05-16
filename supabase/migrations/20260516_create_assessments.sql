-- Assessments / Anamnesis table
CREATE TABLE assessments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  trainer_id UUID REFERENCES profiles(id) NOT NULL,
  objective TEXT NOT NULL, -- e.g., hypertrophy, weight_loss, conditioning
  experience_level TEXT NOT NULL, -- e.g., beginner, intermediate, advanced
  limitations TEXT, -- e.g., knee pain, back pain
  weight_kg NUMERIC,
  height_cm NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS Policies
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Trainers can manage their students assessments" ON assessments FOR ALL USING (auth.uid() = trainer_id);
CREATE POLICY "Students can view their own assessments" ON assessments FOR SELECT USING (auth.uid() = student_id);
