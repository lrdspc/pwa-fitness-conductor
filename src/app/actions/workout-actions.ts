'use server';

import { z } from 'zod';
import { createServerClient } from '@/lib/supabase-server';

const WorkoutSchema = z.object({
  student_id: z.string().uuid('ID do aluno inválido'),
  title: z.string().min(3, 'O título deve ter pelo menos 3 caracteres'),
  description: z.string().optional(),
});

const WorkoutExerciseSchema = z.object({
  workout_id: z.string().uuid('ID do treino inválido'),
  exercise_id: z.string().uuid('ID do exercício inválido'),
  sets: z.number().int().min(1, 'Mínimo de 1 série'),
  reps: z.string().min(1, 'Repetições obrigatórias'),
  weight_kg: z.number().min(0, 'Carga não pode ser negativa'),
  order_index: z.number().int().min(0),
});

export async function createWorkout(data: unknown) {
  try {
    const validated = WorkoutSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Não autorizado');

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'trainer') throw new Error('Acesso negado: Apenas treinadores podem criar treinos');

    const { data: workout, error } = await supabase
      .from('workouts')
      .insert({ 
        student_id: validated.student_id,
        title: validated.title,
        description: validated.description,
        trainer_id: user.id 
      })
      .select()
      .single();

    if (error) throw error;
    return workout;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(error.issues.map(e => e.message).join(', '));
    }
    const errorMessage = error instanceof Error ? error.message : 'Falha ao criar treino';
    console.error('createWorkout Error:', error);
    throw new Error(errorMessage);
  }
}

export async function addExerciseToWorkout(data: unknown) {
  try {
    const validated = WorkoutExerciseSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Não autorizado');

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'trainer') throw new Error('Acesso negado');

    const { data: exercise, error } = await supabase
      .from('workout_exercises')
      .insert(validated)
      .select()
      .single();

    if (error) throw error;
    return exercise;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(error.issues.map(e => e.message).join(', '));
    }
    const errorMessage = error instanceof Error ? error.message : 'Falha ao adicionar exercício';
    console.error('addExerciseToWorkout Error:', error);
    throw new Error(errorMessage);
  }
}
