import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export function ReasonCard({
  index,
  condensed = false,
}: {
  index: 1 | 2 | 3 | 4;
  condensed?: boolean;
}) {
  const t = useTranslations('why.reasons');

  return (
    <article className={cn('card h-full p-6 lg:p-8', !condensed && 'lg:p-10')}>
      <p className="flex items-baseline gap-3 text-sm text-ink-muted">
        <span className="font-medium text-accent">{String(index).padStart(2, '0')}</span>
        <span>{t(`${index}.tag`)}</span>
      </p>
      <h3 className="mt-4 text-xl">{t(`${index}.title`)}</h3>
      {!condensed && <p className="mt-3 text-ink-muted">{t(`${index}.body`)}</p>}
    </article>
  );
}
