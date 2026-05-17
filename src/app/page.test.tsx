import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Home from './page';

// Mock Supabase
vi.mock('@/lib/supabase/supabase', () => ({
  createClient: vi.fn(() => ({
    auth: {
      signInWithOtp: vi.fn().mockResolvedValue({ error: null })
    }
  }))
}));

describe('Home Page (Student Login)', () => {
  it('renders student access title', () => {
    render(<Home />);
    expect(screen.getByText(/ACESSO DO ALUNO/i)).toBeDefined();
    expect(screen.getByPlaceholderText(/SEU E-MAIL/i)).toBeDefined();
  });
});
