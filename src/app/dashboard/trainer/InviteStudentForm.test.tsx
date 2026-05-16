import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import InviteStudentForm from './InviteStudentForm';
import * as reactDom from 'react-dom';

// Minimal mock for useActionState since it's complex to mock fully in jsdom
vi.mock('react', async () => {
  const actual = await vi.importActual('react');
  return {
    ...actual,
    useActionState: vi.fn((action, initialState) => {
      if (initialState && (initialState as any).message === 'PENDING_TEST') {
        return [null, vi.fn(), true];
      }
      return [initialState, vi.fn(), false];
    })
  };
});

describe('InviteStudentForm', () => {
  it('renders form elements', () => {
    render(<InviteStudentForm />);
    expect(screen.getByPlaceholderText(/NOME DO ALUNO/i)).toBeDefined();
    expect(screen.getByPlaceholderText(/E-MAIL DO ALUNO/i)).toBeDefined();
  });

  it('displays state message when present', () => {
    render(<InviteStudentForm initialTestState={{ success: true, message: 'Success!' }} />);
    expect(screen.getByText('Success!')).toBeDefined();
  });

  it('displays error state message when present', () => {
    render(<InviteStudentForm initialTestState={{ success: false, message: 'Error!' }} />);
    expect(screen.getByText('Error!')).toBeDefined();
  });

  it('displays pending state when submitting', () => {
    render(<InviteStudentForm initialTestState={{ success: false, message: 'PENDING_TEST' }} />);
    expect(screen.getByText('ENVIANDO...')).toBeDefined();
  });
});
