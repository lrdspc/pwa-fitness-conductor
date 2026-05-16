import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrutalistInput } from './BrutalistInput';

describe('BrutalistInput', () => {
  it('renders label and input', () => {
    render(<BrutalistInput label="Test Label" placeholder="Test Placeholder" />);
    expect(screen.getByPlaceholderText('Test Placeholder')).toBeDefined();
  });

  it('handles change events', () => {
    const handleChange = vi.fn();
    render(<BrutalistInput onChange={handleChange} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'new value' } });
    expect(handleChange).toHaveBeenCalled();
  });
});
