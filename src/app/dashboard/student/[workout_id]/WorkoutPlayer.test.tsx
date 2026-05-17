import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import WorkoutPlayer from './WorkoutPlayer';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

vi.mock('@/app/actions/session-actions', () => ({
  createSession: vi.fn().mockResolvedValue({ id: 's1', current_exercise_index: 0 }),
  updateSession: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('@/app/actions/log-actions', () => ({
  getLatestLogsPerExercise: vi.fn().mockResolvedValue([]),
}));

vi.mock('@/lib/utils/sync-manager', () => ({
  syncWorkoutLogs: vi.fn().mockResolvedValue(undefined),
}));

const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

beforeEach(() => { mockPush.mockClear(); queryClient.clear(); });

const mockExercises = [
  { exercise_id: '1', sets: 3, reps: 10, weight_kg: 50, order_index: 0, rest_seconds: 60, exercises: { name: 'Bench Press', video_url: 'https://youtube.com/watch?v=mock' } }
];

describe('WorkoutPlayer', () => {
  it('renders correctly with given exercises', async () => {
    await act(async () => {
      render(
        <QueryClientProvider client={queryClient}>
          <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
        </QueryClientProvider>
      );
    });
    expect(screen.getAllByText('Bench Press').length).toBeGreaterThan(0);
    expect(screen.getByText('REGISTRAR SÉRIE')).toBeDefined();
  });

  it('logs a set and starts rest timer correctly', async () => {
    await act(async () => {
      render(
        <QueryClientProvider client={queryClient}>
          <WorkoutPlayer workoutId="w1" exercises={mockExercises} />
        </QueryClientProvider>
      );
    });
    const weightInput = screen.getByPlaceholderText('KG');
    const repsInput = screen.getByPlaceholderText('REPS');
    const logButton = screen.getByRole('button', { name: 'REGISTRAR SÉRIE' });

    fireEvent.change(weightInput, { target: { value: '60' } });
    fireEvent.change(repsInput, { target: { value: '8' } });
    await act(async () => { fireEvent.click(logButton); });

    expect(screen.getByText('DESCANSO')).toBeDefined();
    expect(screen.getByText('PULAR')).toBeDefined();
  });

  it('handles empty exercises list', async () => {
    await act(async () => {
      render(
        <QueryClientProvider client={queryClient}>
          <WorkoutPlayer workoutId="w1" exercises={[]} />
        </QueryClientProvider>
      );
    });
    expect(screen.getByText('Nenhum exercício.')).toBeDefined();
  });

  it('navigates and finishes workout', async () => {
    const multiExercises = [
      ...mockExercises,
      { exercise_id: '2', sets: 3, reps: 10, weight_kg: 50, order_index: 1, rest_seconds: 60, exercises: { name: 'Squat' } }
    ];

    await act(async () => {
      render(
        <QueryClientProvider client={queryClient}>
          <WorkoutPlayer workoutId="w1" exercises={multiExercises} />
        </QueryClientProvider>
      );
    });

    expect(screen.getAllByText('Bench Press').length).toBeGreaterThan(0);

    await act(async () => { fireEvent.click(screen.getByText('PRÓXIMO')); });
    expect(screen.getAllByText('Squat').length).toBeGreaterThan(0);

    await act(async () => { fireEvent.click(screen.getByText('ANTERIOR')); });
    expect(screen.getAllByText('Bench Press').length).toBeGreaterThan(0);

    await act(async () => { fireEvent.click(screen.getByText('PRÓXIMO')); });
    await act(async () => { fireEvent.click(screen.getByText('FINALIZAR')); });

    expect(screen.getByText('TREINO CONCLUÍDO!')).toBeDefined();

    await act(async () => { fireEvent.click(screen.getByText('VOLTAR')); });
    expect(mockPush).toHaveBeenCalledWith('/dashboard/student');
  });
});
