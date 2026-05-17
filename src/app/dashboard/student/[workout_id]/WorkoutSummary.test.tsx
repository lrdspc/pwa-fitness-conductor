import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import WorkoutSummary from './WorkoutSummary';

describe('WorkoutSummary', () => {
  it('renders summary correctly', () => {
    render(<WorkoutSummary totalSets={10} totalVolume={5000} />);
    expect(screen.getByText('Workout Complete!')).toBeDefined();
    expect(screen.getByText('You have logged 10 sets.')).toBeDefined();
  });
});
