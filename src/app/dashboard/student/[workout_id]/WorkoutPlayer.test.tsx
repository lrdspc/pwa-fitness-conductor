import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import WorkoutPlayer from './WorkoutPlayer';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const mockExercises = [
  {
    exercise_id: '1',
    sets: 3,
    reps: 10,
    weight_kg: 50,
    order_index: 0,
    exercises: { 
      name: 'Bench Press',
      video_url: 'https://youtube.com/watch?v=mock'
    }
  }
];

describe('WorkoutPlayer', () => {
  it('renders correctly with given exercises', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
      </QueryClientProvider>
    );
    expect(screen.getByText('Bench Press')).toBeDefined();
    expect(screen.getByText('VER EXECUÇÃO')).toBeDefined();
  });

  it('opens video modal when clicking VER EXECUÇÃO', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
      </QueryClientProvider>
    );
    
    const videoButton = screen.getByText('VER EXECUÇÃO');
    fireEvent.click(videoButton);
    
    expect(screen.getByText('FECHAR')).toBeDefined();
  });

  it('logs a set correctly', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
      </QueryClientProvider>
    );
    
    const weightInput = screen.getByPlaceholderText('Carga (kg)');
    const repsInput = screen.getByPlaceholderText('Reps Feitas');
    const logButton = screen.getByRole('button', { name: 'Registrar Série' });

    fireEvent.change(weightInput, { target: { value: '60' } });
    fireEvent.change(repsInput, { target: { value: '8' } });
    
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    fireEvent.click(logButton);
    
    expect(alertSpy).toHaveBeenCalledWith('Série registrada: 60kg x 8 reps');
    alertSpy.mockRestore();
  });

  it('handles empty exercises list', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={[]} />
      </QueryClientProvider>
    );
    expect(screen.getByText('Nenhum exercício configurado para este treino.')).toBeDefined();
  });

  it('navigates and finishes workout', () => {
    const multiExercises = [
      ...mockExercises,
      { exercise_id: '2', sets: 3, reps: 10, weight_kg: 50, order_index: 1, exercises: { name: 'Squat' } }
    ];

    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={multiExercises} />
      </QueryClientProvider>
    );

    // Initial state
    expect(screen.getByText('Bench Press')).toBeDefined();
    
    // Next Exercise
    fireEvent.click(screen.getByText('Próximo Exercício'));
    expect(screen.getByText('Squat')).toBeDefined();

    // Previous Exercise
    fireEvent.click(screen.getByText('Anterior'));
    expect(screen.getByText('Bench Press')).toBeDefined();

    // Finish Workout
    fireEvent.click(screen.getByText('Próximo Exercício')); // Go to squat
    fireEvent.click(screen.getByText('Finalizar Treino')); // Finish

    expect(screen.getByText('Treino Concluído!')).toBeDefined();

    // Test back to dashboard button
    const locationSpy = vi.spyOn(window, 'location', 'get').mockReturnValue({ href: '' } as any);
    fireEvent.click(screen.getByText('Voltar ao Dashboard'));
    expect(window.location.href).toBe('/dashboard/student');
    locationSpy.mockRestore();
  });
});
