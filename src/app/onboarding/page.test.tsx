import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import OnboardingPage from './page'

// Mock Supabase
const mockUpsert = vi.fn(() => Promise.resolve({ error: null }))
const mockGetUser = vi.fn(() => Promise.resolve({ data: { user: { id: '123' } }, error: null }))

vi.mock('@/lib/supabase/supabase', () => ({
  createClient: () => ({
    auth: {
      getUser: mockGetUser,
    },
    from: () => ({
      upsert: mockUpsert,
    }),
  }),
}))

// Mock useRouter
const mockPush = vi.fn()
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

test('OnboardingPage renders title and name input', () => {
  render(<OnboardingPage />)
  expect(screen.getByText('CONFIGURAÇÃO DO TREINADOR')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('SEU NOME')).toBeInTheDocument()
})

test('OnboardingPage submits and redirects to trainer dashboard', async () => {
  render(<OnboardingPage />)
  
  const input = screen.getByPlaceholderText('SEU NOME')
  const button = screen.getByRole('button', { name: /CONCLUIR CONFIGURAÇÃO/i })
  
  fireEvent.change(input, { target: { value: 'Trainer Bob' } })
  fireEvent.click(button)
  
  await waitFor(() => {
    expect(mockUpsert).toHaveBeenCalledWith(expect.objectContaining({
      full_name: 'Trainer Bob',
      role: 'trainer'
    }))
    expect(mockPush).toHaveBeenCalledWith('/dashboard/trainer')
  })
})
