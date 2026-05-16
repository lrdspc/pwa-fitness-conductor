import { WorkoutLog } from '@/lib/types';
import { createClient } from '@/lib/supabase/supabase';

export const syncWorkoutLogs = async (logs: WorkoutLog[]) => {
  if (!navigator.onLine) {
    const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    localStorage.setItem('pending_sync', JSON.stringify([...pending, ...logs]));
    return;
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    console.error('User not authenticated, cannot sync logs');
    return;
  }

  // Map to snake_case for Supabase
  const dbLogs = logs.map(log => ({
    student_id: user.id,
    workout_id: log.workoutId,
    exercise_id: log.exerciseId,
    weight: log.weight,
    reps: log.reps,
    timestamp: log.timestamp
  }));

  const { error } = await supabase
    .from('workout_logs')
    .insert(dbLogs);

  if (error) {
    console.error('Error syncing logs to Supabase:', error);
    // Optionally: Keep in localStorage to retry later
    const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    localStorage.setItem('pending_sync', JSON.stringify([...pending, ...logs]));
  }
};

export const handleBackgroundSync = async () => {
  const pending: WorkoutLog[] = JSON.parse(localStorage.getItem('pending_sync') || '[]');
  if (pending.length > 0) {
    await syncWorkoutLogs(pending);
    localStorage.removeItem('pending_sync');
  }
};
