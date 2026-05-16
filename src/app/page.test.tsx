import { render, screen, fireEvent } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import Home from './page'

// Mock CSS modules
vi.mock('./page.module.css', () => ({
  default: {
    main: 'main',
    loginContainer: 'loginContainer',
    title: 'title',
    subtitle: 'subtitle',
    form: 'form',
    input: 'input',
    button: 'button',
    successMessage: 'successMessage',
    errorMessage: 'errorMessage',
    footer: 'footer',
    trainerLink: 'trainerLink'
  }
}))

// Mock Supabase
vi.mock('@/lib/supabase', () => ({
  createClient: () => ({
    auth: {
      signInWithOtp: vi.fn(() => Promise.resolve({ error: null })),
    },
  }),
}))

test('Home page renders student login elements', () => {
  render(<Home />)
  expect(screen.getByText('STUDENT ACCESS')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('YOUR EMAIL')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /SEND MAGIC LINK/i })).toBeInTheDocument()
  expect(screen.getByText('TRAINER PORTAL')).toBeInTheDocument()
})

test('Home page form can be submitted', () => {
  render(<Home />)
  const input = screen.getByPlaceholderText('YOUR EMAIL')
  const button = screen.getByRole('button', { name: /SEND MAGIC LINK/i })
  
  fireEvent.change(input, { target: { value: 'student@example.com' } })
  fireEvent.click(button)
  
  // Checking disabled state immediately after click
  expect(button).toBeDisabled()
})
