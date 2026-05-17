-- Create the progress-photos bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('progress-photos', 'progress-photos', false)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS policies for progress-photos bucket
-- Trainers can access student folders (trainer-student relationship via profiles.trainer_id)
-- Students can access their own folder
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view their own progress photos') THEN
    CREATE POLICY "Users can view their own progress photos" ON storage.objects FOR SELECT USING (
      bucket_id = 'progress-photos' AND (
        (storage.foldername(name))[1] = auth.uid()::text
        OR EXISTS (
          SELECT 1 FROM public.profiles p
          WHERE p.id = auth.uid()
          AND p.role = 'trainer'
          AND p.id = (SELECT trainer_id FROM public.profiles WHERE id = (storage.foldername(name))[1]::uuid)
        )
      )
    );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can upload their own progress photos') THEN
    CREATE POLICY "Users can upload their own progress photos" ON storage.objects FOR INSERT WITH CHECK (
      bucket_id = 'progress-photos' AND (
        (storage.foldername(name))[1] = auth.uid()::text
        OR EXISTS (
          SELECT 1 FROM public.profiles p
          WHERE p.id = auth.uid()
          AND p.role = 'trainer'
          AND p.id = (SELECT trainer_id FROM public.profiles WHERE id = (storage.foldername(name))[1]::uuid)
        )
      )
    );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update their own progress photos') THEN
    CREATE POLICY "Users can update their own progress photos" ON storage.objects FOR UPDATE USING (
      bucket_id = 'progress-photos' AND (
        (storage.foldername(name))[1] = auth.uid()::text
        OR EXISTS (
          SELECT 1 FROM public.profiles p
          WHERE p.id = auth.uid()
          AND p.role = 'trainer'
          AND p.id = (SELECT trainer_id FROM public.profiles WHERE id = (storage.foldername(name))[1]::uuid)
        )
      )
    );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can delete their own progress photos') THEN
    CREATE POLICY "Users can delete their own progress photos" ON storage.objects FOR DELETE USING (
      bucket_id = 'progress-photos' AND (
        (storage.foldername(name))[1] = auth.uid()::text
        OR EXISTS (
          SELECT 1 FROM public.profiles p
          WHERE p.id = auth.uid()
          AND p.role = 'trainer'
          AND p.id = (SELECT trainer_id FROM public.profiles WHERE id = (storage.foldername(name))[1]::uuid)
        )
      )
    );
  END IF;
END $$;
