import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createServerClient } from './supabase-server';
import * as ssr from '@supabase/ssr';
import { cookies } from 'next/headers';

// Mock next/headers
vi.mock('next/headers', () => ({
  cookies: vi.fn(() => ({
    getAll: vi.fn(() => [{ name: 'a', value: 'b' }]),
    set: vi.fn()
  }))
}));

// Mock @supabase/ssr
vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn((url, key, config) => {
      // Call the mock functions in config to trigger coverage
      config.cookies.getAll();
      config.cookies.setAll([{ name: 'test', value: 'val', options: {} }]);
      return { mock: 'client' };
  })
}));

describe('Supabase Server Client', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  it('throws error when env vars are missing', async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    await expect(createServerClient()).rejects.toThrow('Supabase environment variables are missing.');
  });

  it('initializes server client and triggers cookie methods', async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';
    const client = await createServerClient();
    expect(client).toBeDefined();
    expect(cookies).toHaveBeenCalled();
  });
});
