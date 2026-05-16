import { describe, it, expect } from 'vitest';
import { resolveConflict } from '@/lib/utils/conflict-resolver';
import { WorkoutLog } from '@/lib/types';

describe('Conflict Resolver', () => {
  it('prefers the more recent log', () => {
    const local: WorkoutLog = { workoutId: '1', exerciseId: '1', weight: 50, reps: 10, timestamp: '2026-05-16T10:00:00Z' };
    const remote: WorkoutLog = { workoutId: '1', exerciseId: '1', weight: 50, reps: 10, timestamp: '2026-05-16T11:00:00Z' };
    
    expect(resolveConflict(local, remote)).toBe(remote);
    expect(resolveConflict(remote, local)).toBe(remote);
  });
});
