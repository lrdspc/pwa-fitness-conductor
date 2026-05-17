'use server';

import { createServerClient } from '@/lib/supabase/supabase-server';
import { createNotification } from './notification-actions';

export async function createSession(workoutId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: workout } = await supabase
      .from('workouts')
      .select('student_id, trainer_id')
      .eq('id', workoutId)
      .single();

    if (!workout || workout.student_id !== user.id) {
      throw new Error('Acesso negado');
    }

    const { data: session, error } = await supabase
      .from('workout_sessions')
      .insert({
        workout_id: workoutId,
        student_id: user.id,
        status: 'started',
        current_exercise_index: 0,
        total_sets_completed: 0,
        total_volume: 0,
      })
      .select()
      .single();

    if (error) throw error;
    return session;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao criar sessão';
    console.error('createSession Error:', error);
    throw new Error(errorMessage);
  }
}

export async function updateSession(sessionId: string, data: Partial<{
  status: 'started' | 'paused' | 'completed' | 'abandoned';
  current_exercise_index: number;
  total_sets_completed: number;
  total_volume: number;
}>) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const updateData: Partial<{
      status: 'started' | 'paused' | 'completed' | 'abandoned';
      current_exercise_index: number;
      total_sets_completed: number;
      total_volume: number;
      completed_at: string;
    }> = { ...data };
    if (data.status === 'completed' || data.status === 'abandoned') {
      updateData.completed_at = new Date().toISOString();
    }

    const { data: session, error } = await supabase
      .from('workout_sessions')
      .update(updateData)
      .eq('id', sessionId)
      .eq('student_id', user.id)
      .select()
      .single();

    if (error) throw error;

    if (data.status === 'completed') {
      const { data: workoutSession } = await supabase
        .from('workout_sessions')
        .select('workout_id')
        .eq('id', sessionId)
        .single();

      if (workoutSession) {
        const { data: workout } = await supabase
          .from('workouts')
          .select('trainer_id')
          .eq('id', workoutSession.workout_id)
          .single();

        if (workout?.trainer_id) {
          await createNotification({
            user_id: workout.trainer_id,
            type: 'workout_completed',
            title: 'Aluno concluiu treino',
            body: 'Um aluno concluiu o treino atribuído.',
            link: `/dashboard/trainer/student/${user.id}`,
          }).catch(() => {});
        }
      }
    }

    return session;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao atualizar sessão';
    console.error('updateSession Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getStudentSessions(studentId: string) {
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

    const { data: sessions, error } = await supabase
      .from('workout_sessions')
      .select(`
        *,
        workouts (title, trainer_id)
      `)
      .eq('student_id', studentId)
      .order('started_at', { ascending: false });

    if (error) throw error;
    return sessions;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Falha ao buscar sessões';
    console.error('getStudentSessions Error:', error);
    throw new Error(errorMessage);
  }
}

export async function getActiveSession(workoutId: string) {
  try {
    const supabase = await createServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Não autorizado');

    const { data: session } = await supabase
      .from('workout_sessions')
      .select('*')
      .eq('workout_id', workoutId)
      .eq('student_id', user.id)
      .in('status', ['started', 'paused'])
      .order('started_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    return session;
  } catch (error) {
    console.error('getActiveSession Error:', error);
    return null;
  }
}
