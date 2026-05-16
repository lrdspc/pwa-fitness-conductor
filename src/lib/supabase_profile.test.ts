import { expect, test, vi } from 'vitest'
import { createClient } from './supabase'

// Mock Supabase
vi.mock('@supabase/ssr', () => ({
  createBrowserClient: vi.fn(() => ({
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          single: vi.fn(() => Promise.resolve({
            data: { id: '123', full_name: 'Test User', role: 'trainer' },
            error: null
          }))
        }))
      }))
    })),
    auth: {
      getUser: vi.fn(() => Promise.resolve({ data: { user: { id: '123' } }, error: null }))
    }
  }))
}))

import { getUserProfile } from './supabase'

test('getUserProfile retrieves profile for current user', async () => {
  const profile = await getUserProfile();

  expect(profile).toBeDefined();
  expect(profile?.full_name).toBe('Test User');
  expect(profile?.role).toBe('trainer');
})
