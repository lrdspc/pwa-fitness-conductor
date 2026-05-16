'use server';

import { z } from 'zod';
import { createServerClient } from '@/lib/supabase-server';

const AssessmentSchema = z.object({
  student_id: z.string().uuid('ID do aluno inválido'),
  objective: z.string().min(1, 'Objetivo é obrigatório'),
  experience_level: z.string().min(1, 'Nível de experiência é obrigatório'),
  limitations: z.string().optional(),
  weight: z.number().positive('Peso deve ser positivo'),
  height: z.number().positive('Altura deve ser positiva'),
});

const PhysicalMetricsSchema = z.object({
  student_id: z.string().uuid('ID do aluno inválido'),
  weight_kg: z.number().positive('Peso deve ser positivo'),
  neck_cm: z.number().nonnegative().optional(),
  chest_cm: z.number().nonnegative().optional(),
  waist_cm: z.number().nonnegative().optional(),
  abdomen_cm: z.number().nonnegative().optional(),
  hip_cm: z.number().nonnegative().optional(),
  biceps_r_cm: z.number().nonnegative().optional(),
  biceps_l_cm: z.number().nonnegative().optional(),
  thigh_r_cm: z.number().nonnegative().optional(),
  thigh_l_cm: z.number().nonnegative().optional(),
  calf_r_cm: z.number().nonnegative().optional(),
  calf_l_cm: z.number().nonnegative().optional(),
  skinfold_chest_mm: z.number().nonnegative().optional(),
  skinfold_axillary_mm: z.number().nonnegative().optional(),
  skinfold_triceps_mm: z.number().nonnegative().optional(),
  skinfold_subscapular_mm: z.number().nonnegative().optional(),
  skinfold_abdominal_mm: z.number().nonnegative().optional(),
  skinfold_suprailiac_mm: z.number().nonnegative().optional(),
  skinfold_thigh_mm: z.number().nonnegative().optional(),
});

export async function createAssessment(data: unknown) {
  try {
    const validated = AssessmentSchema.parse(data);
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('Não autorizado');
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

