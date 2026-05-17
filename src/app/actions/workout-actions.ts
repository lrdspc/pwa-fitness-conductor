'use server';

import { z } from 'zod';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { WorkoutSchema, WorkoutExerciseSchema } from '@/lib/validations';
import { sendPushNotification } from './notification-actions';
import { createNotification } from './notification-actions';

export async function createWorkout(data: unknown) {
  try {
    const validated = WorkoutSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Não autorizado');

    const { data: profile } = await supabase
      .from('profiles')
      .select('role, full_name')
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

    // Send push notification to the student
    await sendPushNotification(validated.student_id, {
      title: 'Novo Treino Disponível!',
      body: `Seu treinador ${profile.full_name || ''} adicionou o treino: ${validated.title}.`,
      url: `/dashboard/student/${workout.id}`
    });

    // Create in-app notification
    await createNotification({
      user_id: validated.student_id,
      type: 'new_workout',
      title: 'Novo Treino Disponível!',
      body: `${profile.full_name || 'Seu treinador'} adicionou: ${validated.title}`,
      link: `/dashboard/student/${workout.id}`,
    }).catch(() => {});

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

    // Verify workout belongs to this trainer
    const { data: workout } = await supabase
      .from('workouts')
      .select('trainer_id')
      .eq('id', validated.workout_id)
      .single();

    if (!workout || workout.trainer_id !== user.id) {
      throw new Error('Acesso negado: Treino não pertence a este treinador');
    }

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
