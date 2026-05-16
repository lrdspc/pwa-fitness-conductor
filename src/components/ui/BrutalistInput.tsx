import React, { useId } from 'react';

interface BrutalistInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const BrutalistInput = ({ label, id, ...props }: BrutalistInputProps) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <div className="form-group">
      {label && <label htmlFor={inputId}>{label}</label>}
      <input id={inputId} {...props} />
    </div>
  );
};
