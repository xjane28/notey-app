import * as React from 'react';
import type { LucideIcon } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  children?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      disabled,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const baseClasses = [
      'button',
      `button-${variant}`,
      `button-${size}`,
      fullWidth && 'full-width',
      loading && 'loading',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        className={baseClasses}
        disabled={disabled || loading}
        {...props}
      >
        {LeftIcon && (
          <LeftIcon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 18} />
        )}
        {children}
        {RightIcon && (
          <RightIcon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 18} />
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
