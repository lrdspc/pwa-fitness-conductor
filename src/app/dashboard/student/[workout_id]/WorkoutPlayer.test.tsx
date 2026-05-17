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
    rest_seconds: 60,
    exercises: { 
      name: 'Bench Press',
      video_url: 'https://youtube.com/watch?v=mock'
    }
  }
];

// Mock useRouter
const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

describe('WorkoutPlayer', () => {
  it('renders correctly with given exercises', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
      </QueryClientProvider>
    );
    expect(screen.getByText('Bench Press')).toBeDefined();
    expect(screen.getByText('VÍDEO')).toBeDefined();
  });

  it('opens video modal when clicking VÍDEO', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
      </QueryClientProvider>
    );
    
    const videoButton = screen.getByText('VÍDEO');
    fireEvent.click(videoButton);
    
    expect(screen.getByText('FECHAR')).toBeDefined();
  });

  it('logs a set and starts rest timer correctly', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
      </QueryClientProvider>
    );
    
    const weightInput = screen.getByPlaceholderText('KG');
    const repsInput = screen.getByPlaceholderText('REPS');
    const logButton = screen.getByRole('button', { name: 'REGISTRAR SÉRIE' });

    fireEvent.change(weightInput, { target: { value: '60' } });
    fireEvent.change(repsInput, { target: { value: '8' } });
    
    fireEvent.click(logButton);
    
    expect(screen.getByText('DESCANSO')).toBeDefined();
    expect(screen.getByText('PULAR DESCANSO')).toBeDefined();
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
      { exercise_id: '2', sets: 3, reps: 10, weight_kg: 50, order_index: 1, rest_seconds: 60, exercises: { name: 'Squat' } }
    ];

    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={multiExercises} />
      </QueryClientProvider>
    );

    // Initial state
    expect(screen.getByText('Bench Press')).toBeDefined();
    
    // Next Exercise
    fireEvent.click(screen.getByText('PRÓXIMO'));
    expect(screen.getByText('Squat')).toBeDefined();

    // Previous Exercise
    fireEvent.click(screen.getByText('ANTERIOR'));
    expect(screen.getByText('Bench Press')).toBeDefined();

    // Finish Workout
    fireEvent.click(screen.getByText('PRÓXIMO')); // Go to squat
    fireEvent.click(screen.getByText('FINALIZAR')); // Finish

    expect(screen.getByText('TREINO CONCLUÍDO!')).toBeDefined();

    // Test back to dashboard button
    fireEvent.click(screen.getByText('VOLTAR AO DASHBOARD'));
    expect(mockPush).toHaveBeenCalledWith('/dashboard/student');
  });
});
