'use server';

import { createServerClient } from '@/lib/supabase/supabase-server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const updateMediaSchema = z.object({
  exercise_id: z.string().uuid(),
  video_url: z.string().url().optional().or(z.literal('')),
  thumbnail_url: z.string().url().optional().or(z.literal(''))
});

export async function updateExerciseMedia(formData: FormData) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Unauthorized');
  }

  // Security: Check role-based authorization before sensitive update
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'trainer') {
    throw new Error('Acesso negado: Apenas treinadores podem modificar exercícios');
  }

  const rawData = {
    exercise_id: formData.get('exercise_id'),
    video_url: formData.get('video_url'),
    thumbnail_url: formData.get('thumbnail_url'),
  };

  const parsed = updateMediaSchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error('Invalid data: ' + parsed.error.message);
  }

  const { exercise_id, video_url, thumbnail_url } = parsed.data;

  const { error } = await supabase
    .from('exercises')
    .update({ 
      video_url: video_url || null, 
      thumbnail_url: thumbnail_url || null 
    })
    .eq('id', exercise_id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath('/dashboard/trainer');
}