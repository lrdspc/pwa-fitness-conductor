export const BrutalistButton = ({ children, variant = 'primary', ...props }: { children: React.ReactNode, variant?: 'primary' | 'secondary', [key: string]: any }) => (
  <button className={`brutalist-button ${variant}`} {...props}>
    {children}
  </button>
);
