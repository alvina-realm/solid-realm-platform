import type { ReactNode } from 'react';

export const getFieldErrorId = (fieldId: string) => `${fieldId}-error`;

interface FieldProps {
  htmlFor: string;
  label: string;
  error?: string;
  children: ReactNode;
}

export function Field({ htmlFor, label, error, children }: FieldProps) {
  return (
    <div>
      <label className="label-base" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error && (
        <p id={getFieldErrorId(htmlFor)} className="error-message">
          {error}
        </p>
      )}
    </div>
  );
}
