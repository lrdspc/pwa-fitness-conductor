import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import QueryProvider from './query-provider';

describe('QueryProvider', () => {
  it('renders children correctly', () => {
    render(
      <QueryProvider>
        <div>Test Child</div>
      </QueryProvider>
    );
    expect(screen.getByText('Test Child')).toBeDefined();
  });
});
