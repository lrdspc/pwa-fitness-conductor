import React from 'react';

interface BrutalistButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent';
  children: React.ReactNode;
}

export function BrutalistButton({ 
  variant = 'accent', 
  children, 
  className = '', 
  ...props 
}: BrutalistButtonProps) {
  const variantClass = variant === 'secondary' ? 'secondary' : variant === 'primary' ? 'primary' : '';
  
  return (
    <button 
      className={`brutalist-button ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
