'use server';

import { z } from 'zod';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { WorkoutTemplateSchema, TemplateExerciseSchema } from '@/lib/validations';
import { createWorkout, addExerciseToWorkout } from './workout-actions';

export async function createTemplate(data: unknown) {
  try {
    const validated = WorkoutTemplateSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'trainer') throw new Error('Acesso negado: Apenas treinadores podem criar templates');

    const { data: template, error } = await supabase
      .from('workout_templates')
      .insert({
        trainer_id: user.id,
        title: validated.title,
        description: validated.description || null,
      })
      .select()
      .single();

    if (error) throw error;
    return template;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(error.issues.map(e => e.message).join(', '));
    }
    const errorMessage = error instanceof Error ? error.message : 'Falha ao criar template';
    console.error('createTemplate Error:', error);
    throw new Error(errorMessage);
  }
}

export async function addExerciseToTemplate(data: unknown) {
  try {
    const validated = TemplateExerciseSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: template } = await supabase
      .from('workout_templates')
      .select('trainer_id')
      .eq('id', validated.template_id)
      .single();

    if (!template || template.trainer_id !== user.id) throw new Error('Acesso negado');

    const { data: exercise, error } = await supabase
      .from('template_exercises')
      .insert(validated)
      .select()
      .single();

    if (error) throw error;
    return exercise;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(error.issues.map(e => e.message).join(', '));
    }
    const errorMessage = error instanceof Error ? error.message : 'Falha ao adicionar exercício ao template';
    console.error('addExerciseToTemplate Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getTrainerTemplates() {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: templates, error } = await supabase
      .from('workout_templates')
      .select(`
        *,
        template_exercises (
          *,
          exercises (name, video_url, thumbnail_url)
        )
      `)
      .eq('trainer_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return templates;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao buscar templates';
    console.error('getTrainerTemplates Error:', error);
    throw new Error(errorMessage);
  }
}

export async function applyTemplateToStudent(templateId: string, studentId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: template, error: templateError } = await supabase
      .from('workout_templates')
      .select(`
        *,
        template_exercises (
          *,
          exercises (name)
        )
      `)
      .eq('id', templateId)
      .eq('trainer_id', user.id)
      .single();

    if (templateError || !template) throw new Error('Template não encontrado');

    const workout = await createWorkout({
      student_id: studentId,
      title: template.title,
      description: template.description || '',
    });

    if ('success' in workout && !workout.success) {
      throw new Error((workout as { message: string }).message || 'Falha ao criar treino');
    }

    if (template.template_exercises) {
      for (const te of template.template_exercises) {
        const result = await addExerciseToWorkout({
          workout_id: (workout as { id: string }).id,
          exercise_id: te.exercise_id,
          sets: te.sets,
          reps: te.reps,
          weight_kg: te.weight_kg || 0,
          order_index: te.order_index,
          rest_seconds: te.rest_seconds,
        });
        if ('success' in result && !result.success) {
          throw new Error((result as { message: string }).message || 'Falha ao adicionar exercício');
        }
      }
    }

    return workout;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao aplicar template';
    console.error('applyTemplateToStudent Error:', error);
    throw new Error(errorMessage);
  }
}

export async function deleteTemplate(templateId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { error } = await supabase
      .from('workout_templates')
      .delete()
      .eq('id', templateId)
      .eq('trainer_id', user.id);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao excluir template';
    console.error('deleteTemplate Error:', error);
    throw new Error(errorMessage);
  }
}
