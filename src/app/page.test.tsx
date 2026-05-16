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
  expect(screen.getByText('ACESSO DO ALUNO')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('SEU E-MAIL')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /ENVIAR LINK MÁGICO/i })).toBeInTheDocument()
  expect(screen.getByText('PORTAL DO TREINADOR')).toBeInTheDocument()
})

test('Home page form can be submitted', () => {
  render(<Home />)
  const input = screen.getByPlaceholderText('SEU E-MAIL')
  const button = screen.getByRole('button', { name: /ENVIAR LINK MÁGICO/i })
  
  fireEvent.change(input, { target: { value: 'student@example.com' } })
  fireEvent.click(button)
  
  // Checking disabled state immediately after click
  expect(button).toBeDisabled()
})
