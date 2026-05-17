-- Storage RLS policies for progress-photos bucket
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view their own progress photos') THEN
    CREATE POLICY "Users can view their own progress photos" ON storage.objects FOR SELECT USING (bucket_id = 'progress-photos' AND (storage.foldername(name))[1] = auth.uid()::text);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can upload their own progress photos') THEN
    CREATE POLICY "Users can upload their own progress photos" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'progress-photos' AND (storage.foldername(name))[1] = auth.uid()::text);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update their own progress photos') THEN
    CREATE POLICY "Users can update their own progress photos" ON storage.objects FOR UPDATE USING (bucket_id = 'progress-photos' AND (storage.foldername(name))[1] = auth.uid()::text);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can delete their own progress photos') THEN
    CREATE POLICY "Users can delete their own progress photos" ON storage.objects FOR DELETE USING (bucket_id = 'progress-photos' AND (storage.foldername(name))[1] = auth.uid()::text);
  END IF;
END $$;
