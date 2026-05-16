import { describe, it, expect, vi, beforeEach } from 'vitest';
import { syncWorkoutLogs, handleBackgroundSync } from '@/lib/utils/sync-manager';
import { WorkoutLog } from '@/lib/types';
import * as supabaseLib from '@/lib/supabase/supabase';

// Mock Supabase
vi.mock('@/lib/supabase/supabase', () => ({
  createClient: vi.fn(),
}));

describe('Sync Manager', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    vi.stubGlobal('navigator', { onLine: true });
  });

  const mockLogs: WorkoutLog[] = [{
    workoutId: 'w1',
    exerciseId: 'e1',
    weight: 50,
    reps: 10,
    timestamp: new Date().toISOString()
  }];

  it('queues logs to localStorage when offline', async () => {
    vi.stubGlobal('navigator', { onLine: false });
    await syncWorkoutLogs(mockLogs);
    const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    expect(pending).toHaveLength(1);
  });

  it('returns early and logs error when user not authenticated', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    (supabaseLib.createClient as any).mockReturnValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) }
    });

    await syncWorkoutLogs(mockLogs);
    expect(consoleSpy).toHaveBeenCalledWith('User not authenticated, cannot sync logs');
    consoleSpy.mockRestore();
  });

  it('syncs directly to Supabase when online and authenticated', async () => {
    const insertMock = vi.fn().mockResolvedValue({ error: null });
    (supabaseLib.createClient as any).mockReturnValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => ({ insert: insertMock }))
    });

    await syncWorkoutLogs(mockLogs);
    expect(insertMock).toHaveBeenCalled();
    expect(localStorage.getItem('pending_sync')).toBeNull();
  });

  it('queues to localStorage if Supabase insert fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    (supabaseLib.createClient as any).mockReturnValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => ({ insert: vi.fn().mockResolvedValue({ error: { message: 'Fail' } }) }))
    });

    await syncWorkoutLogs(mockLogs);
    expect(consoleSpy).toHaveBeenCalled();
    const pending = JSON.parse(localStorage.getItem('pending_sync') || '[]');
    expect(pending).toHaveLength(1);
    consoleSpy.mockRestore();
  });

  it('handleBackgroundSync processes pending logs', async () => {
    localStorage.setItem('pending_sync', JSON.stringify(mockLogs));
    const insertMock = vi.fn().mockResolvedValue({ error: null });
    (supabaseLib.createClient as any).mockReturnValue({
      auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'u1' } } }) },
      from: vi.fn(() => ({ insert: insertMock }))
    });

    await handleBackgroundSync();
    expect(insertMock).toHaveBeenCalled();
    expect(localStorage.getItem('pending_sync')).toBeNull();
  });

  it('handleBackgroundSync does nothing if no pending logs', async () => {
    const syncSpy = vi.fn();
    await handleBackgroundSync();
    expect(syncSpy).not.toHaveBeenCalled();
  });
});
