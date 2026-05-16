import React from 'react';

interface BrutalistInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const BrutalistInput = ({ label, ...props }: BrutalistInputProps) => (
  <div className="form-group">
    {label && <label>{label}</label>}
    <input {...props} />
  </div>
);
