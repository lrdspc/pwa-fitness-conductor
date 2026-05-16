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
    exercises: { name: 'Bench Press' }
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
    expect(screen.getByText('Target Sets:')).toBeDefined();
    expect(screen.getByText('3')).toBeDefined();
  });

  it('logs a set correctly', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
      </QueryClientProvider>
    );
    
    const weightInput = screen.getByPlaceholderText('Weight (kg)');
    const repsInput = screen.getByPlaceholderText('Reps Done');
    const logButton = screen.getByRole('button', { name: 'Log Set' });

    fireEvent.change(weightInput, { target: { value: '60' } });
    fireEvent.change(repsInput, { target: { value: '8' } });
    
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    fireEvent.click(logButton);
    
    expect(alertSpy).toHaveBeenCalledWith('Set logged: 60kg x 8 reps');
    alertSpy.mockRestore();
  });
});
