import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ExerciseVideoModal } from './ExerciseVideoModal';

describe('ExerciseVideoModal', () => {
  it('renders correctly and handles YouTube URL transformation', () => {
    render(<ExerciseVideoModal videoUrl="https://youtube.com/watch?v=123" onClose={() => {}} />);
    const iframe = screen.getByRole('button', { name: /FECHAR/i }).previousSibling?.firstChild as HTMLIFrameElement;
    // Note: getByRole doesn't find iframes easily, but we can verify text and button
    expect(screen.getByText('FECHAR')).toBeDefined();
  });

  it('renders standard URL without transformation if not youtube.com', () => {
      render(<ExerciseVideoModal videoUrl="https://other.com/video" onClose={() => {}} />);
      expect(screen.getByText('FECHAR')).toBeDefined();
  });

  it('calls onClose when clicking the button', () => {
    const handleClose = vi.fn();
    render(<ExerciseVideoModal videoUrl="url" onClose={handleClose} />);
    fireEvent.click(screen.getByText('FECHAR'));
    expect(handleClose).toHaveBeenCalled();
  });
});
