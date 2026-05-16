import React from 'react';

interface BrutalistCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function BrutalistCard({ children, className = '', style }: BrutalistCardProps) {
  return (
    <div className={`card ${className}`} style={style}>
      {children}
    </div>
  );
}
