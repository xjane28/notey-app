import * as React from 'react';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className, ...props }, ref) => (
    <div className='input-group full-width'>
      {label && (
        <label htmlFor={id} className='label'>
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        className={`input ${error ? 'error' : ''} ${className ?? ''}`}
        {...props}
      />
      {error && <div className='error-text'>{error}</div>}
    </div>
  )
);

Input.displayName = 'Input';
export default Input;
