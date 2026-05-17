-- Progress photos for visual evolution tracking
CREATE TABLE public.progress_photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  trainer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  photo_url TEXT NOT NULL,
  category TEXT CHECK (category IN ('front', 'back', 'side')) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for progress photos
ALTER TABLE public.progress_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students can view their own photos" ON public.progress_photos
  FOR SELECT USING (auth.uid() = student_id);

CREATE POLICY "Trainers can manage photos for their students" ON public.progress_photos
  FOR ALL USING (auth.uid() = trainer_id);

-- Indexes
CREATE INDEX idx_progress_photos_student_id ON public.progress_photos(student_id);
CREATE INDEX idx_progress_photos_created_at ON public.progress_photos(created_at DESC);
CREATE INDEX idx_progress_photos_category ON public.progress_photos(category);
