import { describe, it, expect, vi, beforeEach } from 'vitest';
import { savePhysicalMetrics, getStudentPhysicalHistory } from './assessment-actions';
import * as supabaseServer from '@/lib/supabase/supabase-server';

const MOCK_UUID = '550e8400-e29b-41d4-a716-446655440000';
const OTHER_UUID = '550e8400-e29b-41d4-a716-446655440001';

vi.mock('@/lib/supabase/supabase-server', () => ({
  createServerClient: vi.fn(),
}));

function createMockClient(overrides?: { profileRole?: string; insertResult?: { data: unknown; error: Error | null }; selectResult?: { data: unknown; error: Error | null } }) {
  const profileRole = overrides?.profileRole ?? 'trainer';
  return {
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
    from: vi.fn((table: string) => {
      if (table === 'profiles') {
        return {
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              single: vi.fn().mockResolvedValue({ data: { role: profileRole }, error: null }),
            })),
          })),
        };
      }
      if (table === 'physical_metrics') {
        return {
          insert: vi.fn(() => ({
            select: vi.fn(() => ({
              single: vi.fn().mockResolvedValue(overrides?.insertResult ?? { data: { id: 'new-id' }, error: null }),
            })),
          })),
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              order: vi.fn().mockResolvedValue(overrides?.selectResult ?? { data: [{ weight_kg: 75 }], error: null }),
            })),
          })),
        };
      }
      return {};
    }),
  };
}

describe('Physical Assessment Actions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('savePhysicalMetrics', () => {
    it('saves metrics successfully', async () => {
      const mockClient = createMockClient();
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const res = await savePhysicalMetrics({
        student_id: OTHER_UUID,
        weight_kg: 75.5,
        chest_cm: 100,
        waist_cm: 80,
      });

      expect(res.id).toBe('new-id');
    });

    it('throws error if data is invalid (Zod)', async () => {
      await expect(savePhysicalMetrics({
        student_id: 'invalid-uuid',
        weight_kg: -10,
      })).rejects.toThrow();
    });

    it('throws error if unauthorized', async () => {
      const mockClient = {
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) },
      };
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      await expect(savePhysicalMetrics({
        student_id: OTHER_UUID,
        weight_kg: 75.5,
      })).rejects.toThrow('Não autorizado');
    });
  });

  describe('getStudentPhysicalHistory', () => {
    it('fetches history successfully', async () => {
      const mockClient = createMockClient();
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      const res = await getStudentPhysicalHistory(OTHER_UUID);
      expect(res).toHaveLength(1);
      expect(res[0].weight_kg).toBe(75);
    });

    it('throws error if fetch fails', async () => {
      const mockClient = createMockClient({
        selectResult: { data: null, error: new Error('DB Error') },
      });
      (supabaseServer.createServerClient as ReturnType<typeof vi.fn>).mockResolvedValue(mockClient);

      await expect(getStudentPhysicalHistory(OTHER_UUID)).rejects.toThrow('DB Error');
    });
  });
});
