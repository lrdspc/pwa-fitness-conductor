import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({ push: vi.fn() })),
}));

vi.mock('@/lib/supabase/supabase', () => ({
  createClient: vi.fn(() => ({
    auth: { signInWithPassword: vi.fn().mockResolvedValue({ error: null }) },
  })),
  getUserProfile: vi.fn().mockResolvedValue({ role: 'student' }),
}));

import Home from './page';

describe('Home Page (Student Login)', () => {
  beforeEach(() => { vi.clearAllMocks(); });
  it('renders student access title', () => {
    render(<Home />);
    expect(screen.getByText(/ACESSO DO ALUNO/i)).toBeDefined();
    expect(screen.getByPlaceholderText(/SEU E-MAIL/i)).toBeDefined();
  });
});
