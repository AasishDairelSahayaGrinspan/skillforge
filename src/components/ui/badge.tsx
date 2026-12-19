import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-none border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] font-normal transition-colors whitespace-nowrap',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--bg-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
        brand:
          'bg-[var(--brand-soft)] text-[var(--brand-text)] border-[var(--brand-border)]',
        verified:
          'bg-[var(--verified-soft)] text-[var(--verified)] border-[var(--verified-border)]',
        cyan:
          'bg-[var(--cyan-soft)] text-[var(--cyan)] border-[var(--cyan-border)]',
        amber:
          'bg-[var(--amber-soft)] text-[var(--amber)] border-[var(--amber-border)]',
        violet:
          'bg-[var(--violet-soft)] text-[var(--violet)] border-[var(--violet-border)]',
        outline:
          'bg-transparent text-[var(--text-secondary)] border-[var(--border-strong)]',
        glass:
          'bg-[#0b0b0b] text-[#e7e6d9] border-[#5e5e57]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
