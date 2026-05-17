'use server';

import { createServerClient } from '@/lib/supabase/supabase-server';

export async function getStudentWorkoutLogs(studentId: string, options?: {
  startDate?: string;
  endDate?: string;
  exerciseId?: string;
}) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    // Verify trainer-student relationship or self-access
    if (user.id !== studentId) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('trainer_id')
        .eq('id', studentId)
        .single();
      if (profile?.trainer_id !== user.id) {
        throw new Error('Acesso negado');
      }
    }

    let query = supabase
      .from('workout_logs')
      .select(`
        *,
        workouts (title),
        exercises (name)
      `)
      .eq('student_id', studentId)
      .order('timestamp', { ascending: false });

    if (options?.startDate) {
      query = query.gte('timestamp', options.startDate);
    }
    if (options?.endDate) {
      query = query.lte('timestamp', options.endDate);
    }
    if (options?.exerciseId) {
      query = query.eq('exercise_id', options.exerciseId);
    }

    const { data: logs, error } = await query;

    if (error) throw error;
    return logs;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao buscar logs';
    console.error('getStudentWorkoutLogs Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getExerciseHistory(studentId: string, exerciseId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    if (user.id !== studentId) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('trainer_id')
        .eq('id', studentId)
        .single();
      if (profile?.trainer_id !== user.id) {
        throw new Error('Acesso negado');
      }
    }

    const { data: logs, error } = await supabase
      .from('workout_logs')
      .select(`
        *,
        workouts (title)
      `)
      .eq('student_id', studentId)
      .eq('exercise_id', exerciseId)
      .order('timestamp', { ascending: true });

    if (error) throw error;
    return logs;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao buscar histórico';
    console.error('getExerciseHistory Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getLatestLogsPerExercise(studentId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    if (user.id !== studentId) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('trainer_id')
        .eq('id', studentId)
        .single();
      if (profile?.trainer_id !== user.id) {
        return [];
      }
    }

    const { data: logs, error } = await supabase
      .from('workout_logs')
      .select(`
        *,
        exercises (name)
      `)
      .eq('student_id', studentId)
      .order('timestamp', { ascending: false });

    if (error) throw error;

    const latestByExercise = new Map<string, typeof logs[0]>();
    for (const log of logs || []) {
      if (!latestByExercise.has(log.exercise_id)) {
        latestByExercise.set(log.exercise_id, log);
      }
    }

    return Array.from(latestByExercise.values());
  } catch (error) {
    console.error('getLatestLogsPerExercise Error:', error);
    return [];
  }
}
