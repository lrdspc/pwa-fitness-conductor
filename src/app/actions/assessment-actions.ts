'use server';

import { createServerClient } from '@/lib/supabase-server';

export type AssessmentData = {
  student_id: string;
  objective: string;
  experience_level: string;
  limitations: string;
  weight: number;
  height: number;
};

export async function createAssessment(data: AssessmentData) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  const { data: assessment, error } = await supabase
    .from('assessments')
    .insert([{ ...data, trainer_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return assessment;
}
