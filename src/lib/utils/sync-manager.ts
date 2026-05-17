import { WorkoutLog } from '@/lib/types';
import { createClient } from '@/lib/supabase/supabase';

export const syncWorkoutLogs = async (logs: WorkoutLog[]): Promise<{ success: boolean }> => {
  if (logs.length === 0) return { success: true };

  if (!navigator.onLine) {
    const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    localStorage.setItem('pending_sync', JSON.stringify([...pending, ...logs]));
    return { success: false };
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    console.error('User not authenticated, cannot sync logs');
    return { success: false };
  }

  const dbLogs = logs.map(log => ({
    student_id: user.id,
    workout_id: log.workoutId,
    exercise_id: log.exerciseId,
    weight: log.weight,
    reps: log.reps,
    timestamp: log.timestamp,
    rpe: log.rpe || null,
    notes: log.notes || null,
  }));

  const { error } = await supabase
    .from('workout_logs')
    .insert(dbLogs);

  if (error) {
    console.error('Error syncing logs to Supabase:', error);
    const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    localStorage.setItem('pending_sync', JSON.stringify([...pending, ...logs]));
    return { success: false };
  }

  return { success: true };
};

export const handleBackgroundSync = async () => {
  try {
    const pending: WorkoutLog[] = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    if (pending.length > 0) {
      const result = await syncWorkoutLogs(pending);
      if (result.success) {
        localStorage.removeItem('pending_sync');
      }
    }
  } catch (e) {
    console.error('Background sync failed:', e);
  }
};
