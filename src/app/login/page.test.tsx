import { render, screen, fireEvent } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import LoginPage from './page'

// Mock useRouter
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}))

// Mock Supabase
vi.mock('@/lib/supabase/supabase', () => ({
  createClient: () => ({
    auth: {
      signInWithPassword: vi.fn(),
      signUp: vi.fn(),
    },
  }),
  getUserProfile: vi.fn(),
}))

test('LoginPage renders email and password inputs', () => {
  render(<LoginPage />)
  expect(screen.getByText('PORTAL DO TREINADOR')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('E-MAIL')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('SENHA')).toBeInTheDocument()
})

test('LoginPage has Sign In and Sign Up buttons', () => {
  render(<LoginPage />)
  expect(screen.getByRole('button', { name: /ENTRAR/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /CADASTRAR/i })).toBeInTheDocument()
})
