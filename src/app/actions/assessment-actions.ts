'use server';

import { z } from 'zod';
import { createServerClient } from '@/lib/supabase/supabase-server';
import { AssessmentSchema, PhysicalMetricsSchema } from '@/lib/validations';

export async function createAssessment(data: unknown) {
  try {
    const validated = AssessmentSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Não autorizado');
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'trainer') {
      throw new Error('Acesso negado: Apenas treinadores podem criar avaliações');
    }

    const { data: assessment, error } = await supabase
      .from('assessments')
      .insert([{ 
        student_id: validated.student_id,
        objective: validated.objective,
        experience_level: validated.experience_level,
        limitations: validated.limitations,
        weight_kg: validated.weight,
        height_cm: validated.height,
        trainer_id: user.id 
      }])
      .select()
      .single();

    if (error) {
      throw error;
    }
    
    return assessment;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(error.issues.map(e => e.message).join(', '));
    }
    throw error;
  }
}

export async function savePhysicalMetrics(data: unknown) {
  try {
    const validated = PhysicalMetricsSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Não autorizado');
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profile?.role !== 'trainer') {
      throw new Error('Acesso negado: Apenas treinadores podem salvar métricas');
    }

    const { data: metrics, error } = await supabase
      .from('physical_metrics')
      .insert([{
        ...validated,
        trainer_id: user.id
      }])
      .select()
      .single();

    if (error) {
      throw error;
    }

    return metrics;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(error.issues.map(e => e.message).join(', '));
    }
    throw error;
  }
}

export async function getStudentPhysicalHistory(studentId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: metrics, error } = await supabase
      .from('physical_metrics')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return metrics;
  } catch (error) {
    throw error;
  }
}

