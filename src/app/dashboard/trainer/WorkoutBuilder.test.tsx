import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import WorkoutBuilder from './WorkoutBuilder';
import * as workoutActions from '@/app/actions/workout-actions';

vi.mock('@/app/actions/workout-actions', () => ({
  createWorkout: vi.fn(),
  addExerciseToWorkout: vi.fn()
}));

const mockStudents = [{ id: 's1', full_name: 'Student 1', updated_at: null, role: 'student' as const }];
const mockExercises = [{ id: 'e1', name: 'Exercise 1' }];

describe('WorkoutBuilder', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  it('completes workout creation successfully', async () => {
    (workoutActions.createWorkout as any).mockResolvedValue({ id: 'w1' });
    (workoutActions.addExerciseToWorkout as any).mockResolvedValue({ id: 'we1' });

    render(<WorkoutBuilder students={mockStudents} exercises={mockExercises} trainerId="t1" />);
    
    fireEvent.change(screen.getByLabelText(/Aluno/i), { target: { value: 's1' } });
    fireEvent.change(screen.getByLabelText(/Título do Treino/i), { target: { value: 'My Workout' } });
    
    // Change sets, reps, weight to hit those branches
    const inputs = screen.getAllByRole('spinbutton'); // sets, weight_kg
    fireEvent.change(inputs[0], { target: { value: '4' } }); // sets
    fireEvent.change(inputs[1], { target: { value: '60' } }); // weight_kg
    
    const textInputs = screen.getAllByRole('textbox'); // description, reps
    fireEvent.change(textInputs[1], { target: { value: '12' } }); // reps

    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[1], { target: { value: 'e1' } }); // Select exercise

    // Add empty exercise to hit the skip branch in handleSubmit
    fireEvent.click(screen.getByText('+ Adicionar Exercício'));

    fireEvent.submit(screen.getByText('Salvar Treino').closest('form') as HTMLFormElement);

    await waitFor(() => expect(workoutActions.createWorkout).toHaveBeenCalled(), { timeout: 3000 });
    expect(window.alert).toHaveBeenCalledWith('Treino criado com sucesso!');
  });

  it('handles error during save', async () => {
      (workoutActions.createWorkout as any).mockRejectedValue(new Error('Fail'));
      render(<WorkoutBuilder students={mockStudents} exercises={mockExercises} trainerId="t1" />);
      
      fireEvent.change(screen.getByLabelText(/Aluno/i), { target: { value: 's1' } });
      fireEvent.change(screen.getByLabelText(/Título do Treino/i), { target: { value: 'Fail' } });
      
      const selects = screen.getAllByRole('combobox');
      fireEvent.change(selects[1], { target: { value: 'e1' } });

      fireEvent.submit(screen.getByText('Salvar Treino').closest('form') as HTMLFormElement);
      await waitFor(() => expect(window.alert).toHaveBeenCalledWith('Erro ao criar treino'), { timeout: 3000 });
  });
});
