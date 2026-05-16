import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { Home } from './page'

// Mock CSS modules
vi.mock('./page.module.css', () => ({
  default: {
    main: 'main',
    title: 'title',
    subtitle: 'subtitle',
    container: 'container',
    card: 'card'
  }
}))

test('Home page renders title and subtitle', () => {
  render(<Home />)
  expect(screen.getByText('PWA Personal Trainer')).toBeInTheDocument()
  expect(screen.getByText('Raw. Bold. Results.')).toBeInTheDocument()
})
