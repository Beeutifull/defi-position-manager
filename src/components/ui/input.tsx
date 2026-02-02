import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'w-full rounded-lg border bg-background px-3 py-2 text-text-primary outline-none transition-all',
          'placeholder:text-text-tertiary',
          'focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background',
          error
            ? 'border-danger focus:ring-danger'
            : 'border-border hover:border-border-hover focus:border-accent',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
