import { render, screen, fireEvent } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import OnboardingPage from './page'

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  createClient: () => ({
    auth: {
      getUser: vi.fn(() => Promise.resolve({ data: { user: { id: '123' } }, error: null })),
    },
    from: vi.fn(() => ({
      upsert: vi.fn(() => Promise.resolve({ error: null })),
    })),
  }),
}))

// Mock useRouter
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}))

test('OnboardingPage renders title and inputs', () => {
  render(<OnboardingPage />)
  expect(screen.getByText('WHO ARE YOU?')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('YOUR NAME')).toBeInTheDocument()
  expect(screen.getByText('TRAINER')).toBeInTheDocument()
  expect(screen.getByText('STUDENT')).toBeInTheDocument()
})

test('OnboardingPage can select a role', () => {
  render(<OnboardingPage />)
  const trainerCard = screen.getByText('TRAINER').parentElement!
  fireEvent.click(trainerCard)
  expect(trainerCard).toHaveClass(/roleCardSelected/)
})
