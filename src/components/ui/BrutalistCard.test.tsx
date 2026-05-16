import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrutalistCard } from './BrutalistCard';

describe('BrutalistCard', () => {
  it('renders children correctly', () => {
    render(<BrutalistCard>Test Content</BrutalistCard>);
    expect(screen.getByText('Test Content')).toBeDefined();
  });
});
