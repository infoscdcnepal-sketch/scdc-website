import * as React from 'react';
import { cn } from '@/lib/utils';

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded border border-line bg-white px-3 py-1 text-sm font-medium text-ink',
        className
      )}
      {...props}
    />
  );
}
