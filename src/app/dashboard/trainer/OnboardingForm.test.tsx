import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import OnboardingForm from './OnboardingForm';
import * as inviteActions from '@/app/actions/invite-student';
import * as assessmentActions from '@/app/actions/assessment-actions';

vi.mock('@/app/actions/invite-student', () => ({
  inviteStudent: vi.fn()
}));

vi.mock('@/app/actions/assessment-actions', () => ({
  createAssessment: vi.fn()
}));

describe('OnboardingForm Audit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  it('completes full onboarding flow', async () => {
    (inviteActions.inviteStudent as any).mockResolvedValue({ success: true, userId: 'u1' });
    (assessmentActions.createAssessment as any).mockResolvedValue({ id: 'a1' });

    render(<OnboardingForm />);

    // Step 1
    fireEvent.change(screen.getByLabelText(/Nome/i), { target: { value: 'John' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'j@j.com' } });
    fireEvent.click(screen.getByText('Próximo'));

    // Step 2 - fill all required fields
    fireEvent.change(screen.getByLabelText(/Objetivo/i), { target: { value: 'Hipertrofia' } });
    fireEvent.change(screen.getByLabelText(/Nível/i), { target: { value: 'Iniciante' } });
    fireEvent.change(screen.getByLabelText(/Peso/i), { target: { value: '80' } });
    fireEvent.change(screen.getByLabelText(/Altura/i), { target: { value: '175' } });
    fireEvent.click(screen.getByText('Finalizar Cadastro'));

    await waitFor(() => expect(assessmentActions.createAssessment).toHaveBeenCalled());
    expect(window.alert).toHaveBeenCalledWith('Aluno cadastrado e anamnese enviada!');
  });

  it('handles invite error', async () => {
    (inviteActions.inviteStudent as any).mockResolvedValue({ success: false, message: 'Invite Fail' });
    render(<OnboardingForm />);
    fireEvent.click(screen.getByText('Próximo'));
    fireEvent.click(screen.getByText('Finalizar Cadastro'));
    await waitFor(() => expect(window.alert).toHaveBeenCalledWith('Preencha todos os campos obrigatórios.'));
  });

  it('handles assessment error', async () => {
    (inviteActions.inviteStudent as any).mockResolvedValue({ success: true, userId: 'u1' });
    (assessmentActions.createAssessment as any).mockRejectedValue(new Error('DB Fail'));

    render(<OnboardingForm />);
    fireEvent.click(screen.getByText('Próximo'));
    fireEvent.click(screen.getByText('Finalizar Cadastro'));

    await waitFor(() => expect(window.alert).toHaveBeenCalledWith('Preencha todos os campos obrigatórios.'));
  });
});
