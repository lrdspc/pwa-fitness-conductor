import { describe, it, expect, vi, beforeEach } from 'vitest';
import { inviteStudent } from './invite-student';
import { createWorkout, addExerciseToWorkout } from './workout-actions';
import { createAssessment } from './assessment-actions';
import * as supabaseServer from '@/lib/supabase/supabase-server';

const MOCK_UUID = '550e8400-e29b-41d4-a716-446655440000';
const OTHER_UUID = '550e8400-e29b-41d4-a716-446655440001';

vi.mock('@/lib/supabase/supabase-server', () => ({
  createServerClient: vi.fn(),
  createClient: vi.fn(),
}));

vi.mock('@supabase/supabase-js', () => ({
  createClient: vi.fn(() => ({
    auth: {
      admin: {
        inviteUserByEmail: vi.fn(async (email: string) => {
          if (email === 'fail@test.com') {
            return { data: null, error: { message: 'Invite Fail' } };
          }
          if (email === 'update-fail@test.com') {
            return { data: { user: { id: 'update-fail' } }, error: null };
          }
          return { data: { user: { id: MOCK_UUID } }, error: null };
        }),
      },
    },
    from: vi.fn(() => ({
      update: vi.fn(() => ({
        eq: vi.fn(async (_field: string, val: string) => {
          if (val === 'update-fail') {
            return { error: { message: 'Update Fail' } };
          }
          return { error: null };
        }),
      })),
    })),
  })),
}));

describe('Server Actions Audit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-role-key';
  });

  describe('inviteStudent', () => {
    it('returns error if email or name missing', async () => {
      expect(await inviteStudent({ name: '', email: '' })).toMatchObject({ success: false });
    });

    it('returns error if user not authorized (not a trainer)', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'student' } }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      expect(await inviteStudent({ name: 'Trainer', email: 't@t.com' })).toMatchObject({ success: false });
    });

    it('returns error if admin config missing', async () => {
      delete process.env.SUPABASE_SERVICE_ROLE_KEY;
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const res = await inviteStudent({ name: 'Trainer', email: 't@t.com' });
      expect(res.success).toBe(false);
    });

    it('handles invite error', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const res = await inviteStudent({ name: 'Trainer', email: 'fail@test.com' });
      expect(res.success).toBe(false);
    });

    it('handles profile update error', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const res = await inviteStudent({ name: 'Trainer', email: 'update-fail@test.com' });
      expect(res.success).toBe(false);
      expect(res.message).toContain('falha ao definir a função');
    });

    it('invites student successfully', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const res = await inviteStudent({ name: 'Student Name', email: 's@t.com' });
      expect(res.success).toBe(true);
    });

    it('handles FormData input (Server Action)', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const formData = new FormData();
      formData.append('email', 's@t.com');
      formData.append('full_name', 'Student Name');
      const res = await inviteStudent(null, formData);
      expect(res.success).toBe(true);
    });

    it('handles generic exception', async () => {
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockImplementation(() => {
        throw new Error('Crash');
      });
      const res = await inviteStudent({ name: 'Trainer', email: 't@t.com' });
      expect(res.success).toBe(false);
    });
  });

  describe('workout-actions', () => {
    it('creates workout successfully', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })),
          insert: vi.fn(() => ({ select: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { id: MOCK_UUID }, error: null }) })) })),
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const res = await createWorkout({ student_id: OTHER_UUID, title: 'Treino A', description: 'D' });
      expect(res.id).toBe(MOCK_UUID);
    });

    it('throws error if workout creation fails', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })),
          insert: vi.fn(() => ({ select: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: null, error: new Error('DB Fail') }) })) })),
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      await expect(createWorkout({ student_id: OTHER_UUID, title: 'Treino A', description: 'D' })).rejects.toThrow('DB Fail');
    });

    it('adds exercise successfully', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })),
          insert: vi.fn(() => ({ select: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { id: MOCK_UUID }, error: null }) })) })),
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const res = await addExerciseToWorkout({ workout_id: MOCK_UUID, exercise_id: OTHER_UUID, sets: 3, reps: '10', weight_kg: 50, order_index: 0 });
      expect(res.id).toBe(MOCK_UUID);
    });

    it('throws error if adding exercise fails', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({
          select: vi.fn(() => ({ eq: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { role: 'trainer' } }) })) })),
          insert: vi.fn(() => ({ select: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: null, error: new Error('DB Fail') }) })) })),
        })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      await expect(addExerciseToWorkout({ workout_id: MOCK_UUID, exercise_id: OTHER_UUID, sets: 3, reps: '10', weight_kg: 50, order_index: 0 })).rejects.toThrow('DB Fail');
    });
  });

  describe('assessment-actions', () => {
    it('creates assessment successfully', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ insert: vi.fn(() => ({ select: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: { id: MOCK_UUID }, error: null }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      const res = await createAssessment({ student_id: OTHER_UUID, objective: 'O', experience_level: 'B', limitations: 'L', weight: 80, height: 180 });
      expect(res.id).toBe(MOCK_UUID);
    });

    it('throws error if user unauthorized', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      await expect(createAssessment({ student_id: OTHER_UUID, objective: 'O', experience_level: 'B', limitations: 'L', weight: 80, height: 180 })).rejects.toThrow('Não autorizado');
    });

    it('throws error if assessment creation fails', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({ insert: vi.fn(() => ({ select: vi.fn(() => ({ single: vi.fn().mockResolvedValue({ data: null, error: new Error('DB Fail') }) })) })) })),
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);
      await expect(createAssessment({ student_id: OTHER_UUID, objective: 'O', experience_level: 'B', limitations: 'L', weight: 80, height: 180 })).rejects.toThrow('DB Fail');
    });
  });
});