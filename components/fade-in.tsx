import type { ReactNode } from 'react';

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** Kept for call-site compatibility; content no longer animates on scroll. */
  delay?: number;
};

/**
 * Layout wrapper. Scroll-triggered fades were removed in the design pass:
 * content is visible as soon as it is on screen.
 */
export function FadeIn({ children, className }: FadeInProps) {
  return <div className={className}>{children}</div>;
}
