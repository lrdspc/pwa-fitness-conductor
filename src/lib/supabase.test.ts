import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createClient, getUserProfile } from './supabase';

// Mock Supabase SSR
vi.mock('@supabase/ssr', () => ({
  createBrowserClient: vi.fn((url, key) => ({
    from: vi.fn((table) => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(() => {
            if (url === 'error-url') return Promise.resolve({ data: null, error: { message: 'DB Error' } });
            return Promise.resolve({ data: { id: 'test-user', role: 'student' }, error: null });
          })
        }))
      }))
    }))
  }))
}));

describe('Supabase Lib', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  it('throws error when environment variables are missing', () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    expect(() => createClient()).toThrow('Supabase environment variables are missing.');
  });

  it('initializes client successfully when env vars are present', () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';
    const client = createClient();
    expect(client).toBeDefined();
  });

  it('getUserProfile retrieves profile correctly', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';
    const profile = await getUserProfile({ id: 'test-user' });
    expect(profile?.id).toBe('test-user');
  });

  it('getUserProfile returns null on database error', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'error-url';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';
    const profile = await getUserProfile({ id: 'test-user' });
    expect(profile).toBeNull();
  });
});
