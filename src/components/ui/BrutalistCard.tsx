import React from 'react';

export function BrutalistCard({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}
