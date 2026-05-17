-- Physical Metrics table for periodic assessments
CREATE TABLE physical_metrics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  trainer_id UUID REFERENCES profiles(id) NOT NULL,
  weight_kg NUMERIC,
  
  -- Circumferences (cm)
  neck_cm NUMERIC,
  chest_cm NUMERIC,
  waist_cm NUMERIC,
  abdomen_cm NUMERIC,
  hip_cm NUMERIC,
  biceps_r_cm NUMERIC,
  biceps_l_cm NUMERIC,
  thigh_r_cm NUMERIC,
  thigh_l_cm NUMERIC,
  calf_r_cm NUMERIC,
  calf_l_cm NUMERIC,
  
  -- Skinfolds (mm)
  skinfold_chest_mm NUMERIC,
  skinfold_axillary_mm NUMERIC,
  skinfold_triceps_mm NUMERIC,
  skinfold_subscapular_mm NUMERIC,
  skinfold_abdominal_mm NUMERIC,
  skinfold_suprailiac_mm NUMERIC,
  skinfold_thigh_mm NUMERIC,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS Policies
ALTER TABLE physical_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Trainers can manage metrics for their students" 
ON physical_metrics FOR ALL 
USING (auth.uid() = trainer_id);

CREATE POLICY "Students can view their own metrics" 
ON physical_metrics FOR SELECT 
USING (auth.uid() = student_id);
