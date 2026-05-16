export const syncWorkoutLogs = async (logs: any[]) => {
  if (!navigator.onLine) {
    localStorage.setItem('pending_sync', JSON.stringify([...JSON.parse(localStorage.getItem('pending_sync') || '[]'), ...logs]));
    return;
  }
  // Lógica real de API
  console.log('Syncing logs...', logs);
};

export const handleBackgroundSync = async () => {
  const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
  if (pending.length > 0) {
    await syncWorkoutLogs(pending);
    localStorage.removeItem('pending_sync');
  }
};
