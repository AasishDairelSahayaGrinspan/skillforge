import * as React from 'react';
import { cn } from '../../lib/utils';

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = 'text', ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      'flex h-10 w-full rounded-none border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3.5 py-2 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 outline-none focus:border-[var(--brand)] focus:ring-1 focus:ring-[var(--brand)]',
      className,
    )}
    {...props}
  />
));
Input.displayName = 'Input';
