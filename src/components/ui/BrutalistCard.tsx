export const BrutalistCard = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`card ${className}`}>
    {children}
  </div>
);
