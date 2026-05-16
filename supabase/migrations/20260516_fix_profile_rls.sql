-- Update profiles RLS policies to be more restrictive
-- Drop existing public read policy
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON profiles;

-- 1. Users can always see their own profile
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

-- 2. Trainers can see profiles of students assigned to them
CREATE POLICY "Trainers can view their students" ON profiles
  FOR SELECT USING (
    role = 'student' AND trainer_id = auth.uid()
  );

-- 3. Students can see their trainer's profile
CREATE POLICY "Students can view their trainer" ON profiles
  FOR SELECT USING (
    role = 'trainer' AND id IN (
      SELECT trainer_id FROM profiles WHERE id = auth.uid()
    )
  );
