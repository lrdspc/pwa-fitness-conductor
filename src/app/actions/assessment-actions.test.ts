import { describe, it, expect, vi, beforeEach } from 'vitest';
import { savePhysicalMetrics, getStudentPhysicalHistory, uploadEvolutionPhoto } from './assessment-actions';
import * as supabaseServer from '@/lib/supabase/supabase-server';

const MOCK_UUID = '550e8400-e29b-41d4-a716-446655440000';
const OTHER_UUID = '550e8400-e29b-41d4-a716-446655440001';

vi.mock('@/lib/supabase/supabase-server', () => ({
  createServerClient: vi.fn(),
}));

describe('Physical Assessment Actions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('savePhysicalMetrics', () => {
    it('saves metrics successfully', async () => {
      (supabaseServer.createServerClient as any).mockResolvedValue({
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        from: vi.fn(() => ({
          insert: vi.fn(() => ({
            select: vi.fn(() => ({
              single: vi.fn().mockResolvedValue({ data: { id: 'new-id' }, error: null })
            }))
          }))
        }))
      });

      const res = await savePhysicalMetrics({
        student_id: OTHER_UUID,
        weight_kg: 75.5,
        chest_cm: 100,
        waist_cm: 80
      });

      expect(res.id).toBe('new-id');
    });

    it('throws error if data is invalid (Zod)', async () => {
      await expect(savePhysicalMetrics({
        student_id: 'invalid-uuid',
        weight_kg: -10
      })).rejects.toThrow();
    });

    it('throws error if unauthorized', async () => {
      (supabaseServer.createServerClient as any).mockResolvedValue({
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: null } }) }
      });

      await expect(savePhysicalMetrics({
        student_id: OTHER_UUID,
        weight_kg: 75.5
      })).rejects.toThrow('Não autorizado');
    });
  });

  describe('getStudentPhysicalHistory', () => {
    it('fetches history successfully', async () => {
      (supabaseServer.createServerClient as any).mockResolvedValue({
        from: vi.fn(() => ({
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              order: vi.fn().mockResolvedValue({ data: [{ weight_kg: 75 }], error: null })
            }))
          }))
        }))
      });

      const res = await getStudentPhysicalHistory(OTHER_UUID);
      expect(res).toHaveLength(1);
      expect(res[0].weight_kg).toBe(75);
    });

    it('throws error if fetch fails', async () => {
      (supabaseServer.createServerClient as any).mockResolvedValue({
        from: vi.fn(() => ({
          select: vi.fn(() => ({
            eq: vi.fn(() => ({
              order: vi.fn().mockResolvedValue({ data: null, error: new Error('DB Error') })
            }))
          }))
        }))
      });

      await expect(getStudentPhysicalHistory(OTHER_UUID)).rejects.toThrow('DB Error');
    });
  });

  describe('uploadEvolutionPhoto', () => {
    it('sanitizes file name to prevent path traversal', async () => {
      const mockUpload = vi.fn().mockResolvedValue({ data: { path: 'mock/path' }, error: null });
      const mockGetPublicUrl = vi.fn().mockReturnValue({ data: { publicUrl: 'mock/url' } });
      const mockInsert = vi.fn().mockReturnValue({ select: vi.fn().mockReturnValue({ single: vi.fn().mockResolvedValue({ data: { id: 'photo-id' }, error: null }) }) });

      (supabaseServer.createServerClient as any).mockResolvedValue({
        auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: MOCK_UUID } } }) },
        storage: {
          from: vi.fn(() => ({
            upload: mockUpload,
            getPublicUrl: mockGetPublicUrl
          }))
        },
        from: vi.fn(() => ({
          insert: mockInsert
        }))
      });

      const formData = new FormData();
      const mockFile = new File([''], '../../../etc/passwd.png', { type: 'image/png' });
      formData.append('photo', mockFile);
      formData.append('label', 'Test');

      await uploadEvolutionPhoto(formData);

      expect(mockUpload).toHaveBeenCalled();
      const uploadArgs = mockUpload.mock.calls[0];
      const uploadedFileName = uploadArgs[0];

      expect(uploadedFileName).not.toContain('../');
      expect(uploadedFileName).toMatch(new RegExp(`^${MOCK_UUID}/\\d+_\\.\\._\\.\\._\\.\\._etc_passwd\\.png$`));
    });
  });
});
