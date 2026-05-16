import { WorkoutLog } from '@/lib/types';

export const resolveConflict = (local: WorkoutLog, remote: WorkoutLog): WorkoutLog => {
  // Simples estratégia: data mais recente ganha
  return new Date(local.timestamp) > new Date(remote.timestamp) ? local : remote;
};
