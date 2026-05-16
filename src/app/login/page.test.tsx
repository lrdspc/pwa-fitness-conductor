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
vi.mock('@/lib/supabase', () => ({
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
  expect(screen.getByText('TRAINER PORTAL')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('EMAIL')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('PASSWORD')).toBeInTheDocument()
})

test('LoginPage has Sign In and Sign Up buttons', () => {
  render(<LoginPage />)
  expect(screen.getByRole('button', { name: /SIGN IN/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /SIGN UP/i })).toBeInTheDocument()
})
