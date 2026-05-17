-- Create storage bucket for evolution photos
-- Note: Bucket creation via SQL is platform-dependent, usually done via UI or CLI
-- This migration focuses on the table and RLS for the photos and user streaks.

-- 1. Create Evolution Photos table
CREATE TABLE public.evolution_photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  photo_url TEXT NOT NULL,
  label TEXT, -- e.g., 'Front', 'Side', 'Back'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Add streak columns to profiles
ALTER TABLE public.profiles ADD COLUMN current_streak INTEGER DEFAULT 0;
ALTER TABLE public.profiles ADD COLUMN last_workout_date DATE;
ALTER TABLE public.profiles ADD COLUMN longest_streak INTEGER DEFAULT 0;

-- 3. RLS for Evolution Photos
ALTER TABLE public.evolution_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can manage their own photos" ON public.evolution_photos
FOR ALL USING (auth.uid() = student_id);

CREATE POLICY "Trainers can view their students photos" ON public.evolution_photos
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE public.profiles.id = public.evolution_photos.student_id 
    AND public.profiles.trainer_id = auth.uid()
  )
);
