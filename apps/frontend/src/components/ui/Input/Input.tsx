import { forwardRef, type InputHTMLAttributes } from 'react';
import { Field, getFieldErrorId } from '@/components/ui/Field';
import { cx } from '@/lib/utils/cx';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { id, label, error, className, ...inputProps },
  ref,
) {
  return (
    <Field htmlFor={id} label={label} error={error}>
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? getFieldErrorId(id) : undefined}
        className={cx('input-base', error && 'input-error', className)}
        {...inputProps}
      />
    </Field>
  );
});
