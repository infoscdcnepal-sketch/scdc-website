import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

/**
 * A page section. Sections are separated by a change of ground or by space
 * only, never by rules or shadows. Pass `bg-surface` for the alternate ground.
 */
export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn('pb-16 pt-20 lg:pb-[72px] lg:pt-[120px]', className)}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
  light = false,
}: {
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-8 max-w-3xl lg:mb-12">
      <h2 className={cn('t-h2', light && 'text-white')}>{title}</h2>
      {subtitle && (
        <p className={cn('mt-4 text-lg', light ? 'text-white/80' : 'text-ink-muted')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
