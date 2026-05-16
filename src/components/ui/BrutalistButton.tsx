import React from 'react';

interface BrutalistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export const BrutalistButton = ({ children, variant = 'primary', ...props }: BrutalistButtonProps) => (
  <button className={`brutalist-button ${variant}`} {...props}>
    {children}
  </button>
);
