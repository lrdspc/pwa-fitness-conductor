import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ExerciseLibrary } from './ExerciseLibrary';

const mockExercises = [
  { id: '1', name: 'Exercise 1', thumbnail_url: 'thumb1', video_url: 'vid1' },
  { id: '2', name: 'Exercise 2' }
];

describe('ExerciseLibrary', () => {
  it('renders all exercises including media tags', () => {
    render(<ExerciseLibrary exercises={mockExercises} />);
    expect(screen.getByText('Exercise 1')).toBeDefined();
    expect(screen.getByText('Exercise 2')).toBeDefined();
    expect(screen.getByText('[VÍDEO DISPONÍVEL]')).toBeDefined();
    expect(screen.getByText('SEM MÍDIA')).toBeDefined();
  });
});
