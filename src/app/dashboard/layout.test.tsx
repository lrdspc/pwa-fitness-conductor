import { render, screen, waitFor } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import DashboardLayout from './layout'

// Mock Supabase
const mockGetSession = vi.fn()
const mockGetUser = vi.fn()
const mockFrom = vi.fn()

vi.mock('@/lib/supabase/supabase', () => ({
  createClient: () => ({
    auth: {
      getSession: mockGetSession,
      getUser: mockGetUser,
      signOut: vi.fn(),
    },
    from: mockFrom,
  }),
  getUserProfile: vi.fn(),
}))

const { getUserProfile } = await import('@/lib/supabase/supabase')

// Mock useRouter
const mockPush = vi.fn()
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
  usePathname: () => '/dashboard',
}))

test('DashboardLayout redirects to login if no session', async () => {
  mockGetSession.mockResolvedValue({ data: { session: null }, error: null })
  
  render(<DashboardLayout><div>Content</div></DashboardLayout>)
  
  await waitFor(() => {
    expect(mockPush).toHaveBeenCalledWith('/login')
  })
})

test('DashboardLayout redirects to onboarding if no profile', async () => {
  mockGetSession.mockResolvedValue({ data: { session: { user: { id: '123' } } }, error: null })
  vi.mocked(getUserProfile).mockResolvedValue(null)
  
  render(<DashboardLayout><div>Content</div></DashboardLayout>)
  
  await waitFor(() => {
    expect(mockPush).toHaveBeenCalledWith('/onboarding')
  })
})

test('DashboardLayout renders content if session and profile exist', async () => {
  mockGetSession.mockResolvedValue({ data: { session: { user: { id: '123' } } }, error: null })
  vi.mocked(getUserProfile).mockResolvedValue({ id: '123', full_name: 'Test', role: 'trainer', updated_at: null })
  
  render(<DashboardLayout><div>Dashboard Content</div></DashboardLayout>)
  
  await waitFor(() => {
    expect(screen.getByText('Dashboard Content')).toBeInTheDocument()
  })
})
