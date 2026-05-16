'use server';

import { createClient } from '@/lib/supabase-server';

export async function createWorkout(data: {
  trainer_id: string;
  student_id: string;
  title: string;
  description: string;
}) {
  const supabase = await createClient();
  const { data: workout, error } = await supabase
    .from('workouts')
    .insert(data)
    .select()
    .single();

  if (error) throw error;
  return workout;
}

export async function addExerciseToWorkout(data: {
  workout_id: string;
  exercise_id: string;
  sets: number;
  reps: string;
  weight_kg: number;
  order_index: number;
}) {
  const supabase = await createClient();
  const { data: exercise, error } = await supabase
    .from('workout_exercises')
    .insert(data)
    .select()
    .single();

  if (error) throw error;
  return exercise;
}
