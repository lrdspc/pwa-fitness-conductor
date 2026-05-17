-- Fix infinite recursion in profiles RLS policies
-- The subquery on the same table caused infinite recursion.
-- Solution: use a SECURITY DEFINER function that bypasses RLS
-- to look up the trainer_id without triggering policies.

-- Drop all existing SELECT policies
DROP POLICY IF EXISTS "Trainers can view their students" ON profiles;
DROP POLICY IF EXISTS "Students can view their trainer" ON profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;

-- Create a helper function that bypasses RLS to get trainer_id
CREATE OR REPLACE FUNCTION public.get_user_trainer_id(user_id UUID)
RETURNS UUID
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT trainer_id FROM profiles WHERE id = user_id;
$$;

-- Recreate safe policies
-- 1. Users can always see their own profile
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

-- 2. Trainers can see students assigned to them
CREATE POLICY "Trainers can view their students" ON profiles
  FOR SELECT USING (
    role = 'student' AND trainer_id = auth.uid()
  );

-- 3. Students can see their trainer (uses RLS-bypassing function)
CREATE POLICY "Students can view their trainer" ON profiles
  FOR SELECT USING (
    role = 'trainer' AND id = public.get_user_trainer_id(auth.uid())
  );

-- 4. Allow viewing profiles of students in the same trainer group
CREATE POLICY "Users can view related profiles" ON profiles
  FOR SELECT USING (
    trainer_id = public.get_user_trainer_id(auth.uid())
    AND trainer_id IS NOT NULL
  );
