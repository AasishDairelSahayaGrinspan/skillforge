import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none font-mono uppercase tracking-[0.06em] text-xs font-normal transition-all duration-150 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--text-primary)] text-[var(--bg-canvas)] border-0 shadow-[var(--rgb-fringe)] hover:shadow-none',
        secondary:
          'bg-[#6236f4] text-[#e7e6d9] border-0 hover:bg-[#815ef6]',
        outline:
          'bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)] hover:border-[var(--text-primary)]',
        ghost:
          'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-canvas)]',
        glass:
          'bg-[#0b0b0b] text-[#e7e6d9] border border-[#5e5e57] hover:bg-[#e7e6d9] hover:text-[#0b0b0b]',
        subtle:
          'bg-[var(--brand-soft)] text-[var(--brand-text)] border border-[var(--brand-border)] hover:bg-[#6236f4] hover:text-[#e7e6d9]',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-8 px-3.5 text-[11px]',
        xs: 'h-7 px-2.5 text-[10px]',
        lg: 'h-12 px-8 text-[13px]',
        icon: 'h-9 w-9',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = 'button', ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { buttonVariants };
