import { WorkoutLog } from './types';

export const syncWorkoutLogs = async (logs: WorkoutLog[]) => {
  if (!navigator.onLine) {
    const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    localStorage.setItem('pending_sync', JSON.stringify([...pending, ...logs]));
    return;
  }
  // Lógica real de API
  console.log('Syncing logs...', logs);
};

export const handleBackgroundSync = async () => {
  const pending: WorkoutLog[] = JSON.parse(localStorage.getItem('pending_sync') || '[]');
  if (pending.length > 0) {
    await syncWorkoutLogs(pending);
    localStorage.removeItem('pending_sync');
  }
};
